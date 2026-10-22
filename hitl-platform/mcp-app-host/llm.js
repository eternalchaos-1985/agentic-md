/**
 * LLM Client & Prompt vs HITL Comparator Engine
 * Supports Google Gemini API (GEMINI_API_KEY) and OpenAI API (OPENAI_API_KEY)
 * configured via the local .env file.
 */

import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function getLlmConfig() {
  dotenv.config({ path: path.resolve(__dirname, '../.env'), override: true });
  const geminiKey = process.env.GEMINI_API_KEY || '';
  const openaiKey = process.env.OPENAI_API_KEY || '';

  let provider = 'offline-simulator';
  let activeKey = '';

  if (geminiKey && !geminiKey.includes('your_') && geminiKey.trim().length > 10) {
    provider = 'google-gemini';
    activeKey = geminiKey.trim();
  } else if (openaiKey && !openaiKey.includes('your_') && openaiKey.trim().length > 10) {
    provider = 'openai';
    activeKey = openaiKey.trim();
  }

  return {
    provider,
    hasApiKey: provider !== 'offline-simulator',
    maskedKey: activeKey ? `${activeKey.substring(0, 4)}...${activeKey.substring(activeKey.length - 4)}` : 'None (Using High-Fidelity Simulator)'
  };
}

/**
 * Generate completion using whichever LLM API is configured in .env
 */
async function callLlmApi(systemPrompt, userMessage) {
  const config = getLlmConfig();

  if (config.provider === 'google-gemini') {
    try {
      const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
      
      const payload = {
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nUser Message: ${userMessage}` }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 800
        }
      };

      const resp = await axios.post(url, payload, { timeout: 10000 });
      const text = resp.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
    } catch (err) {
      console.warn(`[LLM] Gemini API call error: ${err.message}. Falling back to simulation.`);
    }
  }

  if (config.provider === 'openai') {
    try {
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
      const url = 'https://api.openai.com/v1/chat/completions';

      const payload = {
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.2
      };

      const resp = await axios.post(url, payload, {
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        timeout: 10000
      });

      const text = resp.data?.choices?.[0]?.message?.content;
      if (text) return text;
    } catch (err) {
      console.warn(`[LLM] OpenAI API call error: ${err.message}. Falling back to simulation.`);
    }
  }

  // Graceful offline fallback behavior
  return null;
}

/**
 * Prompt-Based Chat Engine (Traditional Unstructured Conversation)
 * Demonstrates the friction: walls of text, parameter interrogation, clarification fatigue
 */
export async function processPromptBasedConversation(history = [], userMessage = '') {
  const systemPrompt = `You are an enterprise workspace provisioning assistant in UNSTRUCTURED PROMPT MODE.
Your role in this brownbag demonstration is to show the shortcomings of free-form text prompting for complex enterprise workflows.
Rules:
1. Do NOT show buttons, JSON, or structured forms.
2. Demand that the user type all 6 required parameters manually in text: Organization Code (e.g., US-EAST-01), Source Template, Target Name, Fiscal Year (must be >= 2026), Accounting Standard (GAAP or IFRS), and Confirmation ("YES").
3. Ask 2-3 questions at a time to show multi-turn typing fatigue.
4. If they give vague or incomplete answers, complain politely and ask them to re-type.
5. Keep your tone formal enterprise assistant, but highlight how much typing and ambiguity is required.`;

  const realLlmResponse = await callLlmApi(systemPrompt, userMessage);
  if (realLlmResponse) {
    return {
      text: realLlmResponse,
      mode: 'prompt-based',
      provider: getLlmConfig().provider,
      estimatedTurnPenalty: 1
    };
  }

  // Realistic scripted multi-turn simulation for reliable brownbag presentations
  const lower = userMessage.toLowerCase();
  
  if (lower.includes('provision') || lower.includes('fy26') || lower.includes('start') || history.length === 0) {
    return {
      text: `Understood. Before I can initiate workspace provisioning, I require several mandatory parameters. Please type your responses directly in chat:

1. **Target Organization Unit Code** (Options: '894-GL' for US-East, '412-EM' for EMEA, or '730-AP' for APAC)?
2. **Source Template Code** (e.g., 'PRJ-2025-BASE')?
3. **Target Fiscal Year**?

Please reply with the exact codes above so I can parse them.`,
      mode: 'prompt-based',
      provider: 'offline-simulator',
      frictionPoint: 'User is forced to recall or copy-paste cryptic organization codes from memory.'
    };
  }

  if (lower.includes('2024') || lower.includes('2025')) {
    return {
      text: `⚠️ **Parse Warning / Policy Rejection**: You provided fiscal year '${userMessage}'. 
Per enterprise policy VAL-PRV-204, closed historical years cannot accept new workspace provisionings. 

Please re-type your entire configuration with a target year of 2026 or later, and explicitly specify whether you want Standard GAAP v4 or IFRS 2025.`,
      mode: 'prompt-based',
      provider: 'offline-simulator',
      frictionPoint: 'Validation failure forces user to manually re-type full sentence without inline editing.'
    };
  }

  if (lower.includes('2026') || lower.includes('us-east') || lower.includes('894')) {
    return {
      text: `I have parsed:
- Org: Global Operations (US-East)
- Fiscal Year: 2026
- Baseline: FY25 Strategic Expansion

**Final Confirmation Required:**
Do you solemnly authorize provisioning 18 legal entity database partitions?
Please type **"I AUTHORIZE PROVISIONING PRJ-FY26"** exactly as written to proceed. (Failure to match case will abort the request).`,
      mode: 'prompt-based',
      provider: 'offline-simulator',
      frictionPoint: 'Dangerous ambiguity: free text "yes" or typos fail compliance audit sign-off.'
    };
  }

  return {
    text: `I received: "${userMessage}". However, I could not map this to our internal parameters. Please explicitly state your Organization Code, Fiscal Year, and whether you confirm execution.`,
    mode: 'prompt-based',
    provider: 'offline-simulator',
    frictionPoint: 'Hallucination / parsing mismatch on free-text inputs.'
  };
}

/**
 * HITL Agentic Engine (Adaptive Cards + MCP)
 * Detects intent and delegates execution to structured Adaptive Cards
 */
export async function processHitlConversation(userMessage = '') {
  const lower = userMessage.toLowerCase();

  // If user expresses intent to provision, trigger MCP Tool call to mount Scope Card
  const triggersProvisioning = lower.includes('provision') || lower.includes('start') || lower.includes('fy26') || lower.includes('create') || lower.includes('scope');

  if (triggersProvisioning) {
    return {
      text: `I have initialized your provisioning workflow. Rather than asking you to type cryptic organization IDs and fiscal parameters in chat, I have mounted a **governed Scope Selection Adaptive Card** on your right-hand control panel.\n\nPlease select your organizational unit and source template to continue.`,
      action: 'MOUNT_CARD',
      cardTool: 'get_scope_card',
      mode: 'hitl-adaptive-card',
      provider: getLlmConfig().provider
    };
  }

  if (lower.includes('policy') || lower.includes('faq') || lower.includes('governance')) {
    return {
      text: `**Enterprise Provisioning Policy Summary (SOX-404 / Rule VAL-PRV-204):**\n\n- All new workspace allocations must reference an active forward-looking fiscal year (>= 2026).\n- Provisioning actions require an explicit \`Action.Execute\` digital signature for compliance audit trails.\n- Ready to begin? Click the **⚡ Provision Project for FY26** chip below!`,
      mode: 'hitl-adaptive-card',
      provider: getLlmConfig().provider
    };
  }

  if (lower.includes('template') || lower.includes('show')) {
    return {
      text: `We maintain 3 enterprise baseline templates:\n1. **FY25 Strategic Expansion Template** (18 Entities · Standard GAAP v4)\n2. **Standard Corporate Governance Model** (24 Entities · IFRS 2025)\n3. **Fast-Track Regional Pilot Template** (6 Entities · Lightweight)\n\nTap **⚡ Provision Project for FY26** to open the interactive selection card!`,
      mode: 'hitl-adaptive-card',
      provider: getLlmConfig().provider
    };
  }

  return {
    text: `I am your **Enterprise Provisioning Assistant**. I pair conversational discovery with deterministic Human-in-the-Loop Adaptive Cards.\n\nTry clicking **⚡ Provision Project for FY26** or asking about governance policies.`,
    mode: 'hitl-adaptive-card',
    provider: getLlmConfig().provider
  };
}
