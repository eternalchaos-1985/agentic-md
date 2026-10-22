import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import {
  getLlmConfig,
  processPromptBasedConversation,
  processHitlConversation
} from './llm.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.MCP_HOST_PORT || 8080;
const PLATFORM_API_BASE = process.env.PLATFORM_API_URL || 'http://localhost:5000';

app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[MCP-Host] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

// 1. A2A Agent Card Discovery Specification
app.get('/.well-known/agent-card.json', (req, res) => {
  res.json({
    name: 'project-provisioning-mcp',
    version: '1.0.0',
    description: 'Enterprise Project Provisioning Agent with Adaptive Cards HITL Governance',
    protocol: 'A2A-JSON-RPC-2.0',
    mcpEndpoint: '/mcp',
    uiResource: '/jobs/{jobId}/adaptive-card/{appId}',
    capabilities: {
      humanInTheLoop: true,
      adaptiveCards: ['1.5'],
      softValidation: true,
      streamableHttp: true
    },
    tools: [
      {
        name: 'get_scope_card',
        description: 'Returns governed Scope & Organization picker Adaptive Card JSON'
      },
      {
        name: 'validate_and_plan',
        description: 'Runs authoritative pre-flight soft-validation against business rules'
      },
      {
        name: 'execute_provisioning',
        description: 'Authorizes and dispatches provisioning to background worker pipeline'
      },
      {
        name: 'poll_job_status',
        description: 'Polls real-time progress and diagnostics for active SystemJob'
      }
    ]
  });
});

// 2. Stateless Model Context Protocol (MCP) Streamable HTTP Tools Endpoint
app.post('/mcp', async (req, res) => {
  const { method, params } = req.body;

  if (method === 'tools/list') {
    return res.json({
      tools: [
        {
          name: 'get_scope_card',
          description: 'Fetches authoritative Scope Selection Adaptive Card',
          inputSchema: { type: 'object', properties: {} }
        },
        {
          name: 'validate_and_plan',
          description: 'Validates target fiscal year and organizational bounds',
          inputSchema: {
            type: 'object',
            properties: {
              organizationId: { type: 'string' },
              fiscalYear: { type: 'string' },
              targetName: { type: 'string' }
            },
            required: ['organizationId', 'fiscalYear']
          }
        },
        {
          name: 'execute_provisioning',
          description: 'Submits authorized execution payload',
          inputSchema: {
            type: 'object',
            properties: {
              jobId: { type: 'string' },
              appId: { type: 'string' },
              organizationId: { type: 'string' },
              fiscalYear: { type: 'string' },
              targetName: { type: 'string' }
            },
            required: ['jobId', 'appId', 'organizationId']
          }
        }
      ]
    });
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const args = params?.arguments || {};

    try {
      if (toolName === 'get_scope_card') {
        const response = await axios.get(`${PLATFORM_API_BASE}/api/v1/provisioning/cards/scope`);
        return res.json({ result: { card: response.data } });
      }

      if (toolName === 'validate_and_plan') {
        const response = await axios.post(`${PLATFORM_API_BASE}/api/v1/provisioning/plan`, args);
        return res.json({ result: response.data });
      }

      if (toolName === 'execute_provisioning') {
        const response = await axios.post(`${PLATFORM_API_BASE}/api/v1/projects/provisioning/execute`, args);
        return res.json({ result: response.data });
      }

      if (toolName === 'poll_job_status') {
        const response = await axios.get(`${PLATFORM_API_BASE}/api/v1/jobs/${args.requestId}/progress`);
        return res.json({ result: response.data });
      }

      return res.status(404).json({ error: `Tool '${toolName}' not found` });
    } catch (err) {
      if (err.response && err.response.data) {
        return res.json({ result: err.response.data });
      }
      return res.status(500).json({ error: err.message });
    }
  }

  res.status(400).json({ error: 'Unsupported MCP method. Supported: tools/list, tools/call' });
});

// 3. Card Action Proxy (Receives Action.Execute events from Host MFE)
app.post('/api/card-action', async (req, res) => {
  const { verb, data = {}, correlation = {} } = req.body;
  console.log(`[MCP-Host] Received Action.Execute: verb=${verb}`, correlation);

  try {
    if (verb === 'selectScope') {
      const resp = await axios.post(`${PLATFORM_API_BASE}/api/v1/provisioning/plan`, {
        organizationId: data.organizationId || 'US-EAST-01',
        sourceTemplateId: data.sourceTemplateId || 'TMP-2025-BASE',
        fiscalYear: '2026',
        targetName: 'FY26-Strategic-Expansion-NorthAmerica'
      });
      return res.json({ nextCard: 'planReview', payload: resp.data });
    }

    if (verb === 'validate') {
      const resp = await axios.post(`${PLATFORM_API_BASE}/api/v1/provisioning/plan`, data);
      return res.json({ nextCard: 'planReview', payload: resp.data });
    }

    if (verb === 'execute') {
      const resp = await axios.post(`${PLATFORM_API_BASE}/api/v1/projects/provisioning/execute`, {
        jobId: correlation.jobId,
        appId: correlation.appId,
        ...data
      });
      return res.json({ nextCard: 'jobProgress', payload: resp.data });
    }

    if (verb === 'poll') {
      const resp = await axios.get(`${PLATFORM_API_BASE}/api/v1/jobs/${data.requestId}/progress`);
      return res.json({ nextCard: 'jobProgress', payload: resp.data });
    }

    if (verb === 'resetFlow') {
      const resp = await axios.get(`${PLATFORM_API_BASE}/api/v1/provisioning/cards/scope`);
      return res.json({ nextCard: 'scope', payload: { card: resp.data } });
    }

    res.status(400).json({ error: `Unrecognized card action verb: ${verb}` });
  } catch (err) {
    if (err.response && err.response.data) {
      return res.json({ nextCard: 'validationFailure', error: err.response.data });
    }
    return res.status(500).json({ error: err.message });
  }
});

// 4. LLM Chat Routes for Demonstration Comparison
// Prompt-Based Chat Route
app.post('/api/chat/prompt-mode', async (req, res) => {
  const { message = '', history = [] } = req.body;
  const reply = await processPromptBasedConversation(history, message);
  res.json(reply);
});

// HITL Adaptive Card Chat Route
app.post('/api/chat/hitl-mode', async (req, res) => {
  const { message = '', history = [] } = req.body;
  const reply = await processHitlConversation(history, message);

  if (reply.action === 'MOUNT_CARD') {
    try {
      const cardResp = await axios.get(`${PLATFORM_API_BASE}/api/v1/provisioning/cards/scope`);
      reply.card = cardResp.data;
    } catch (err) {
      console.warn(`[MCP-Host] Failed to pre-fetch card for LLM: ${err.message}`);
    }
  }

  res.json(reply);
});

// 5. LLM Configuration Status
app.get('/api/llm/status', (req, res) => {
  res.json(getLlmConfig());
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    service: 'mcp-app-host',
    llm: getLlmConfig(),
    platformApiUrl: PLATFORM_API_BASE
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🔌 [MCP App Host / Adapter] running on http://localhost:${PORT}`);
  console.log(`   - A2A Agent Card: http://localhost:${PORT}/.well-known/agent-card.json`);
  console.log(`   - LLM Status:     ${JSON.stringify(getLlmConfig())}`);
  console.log(`=======================================================`);
});
