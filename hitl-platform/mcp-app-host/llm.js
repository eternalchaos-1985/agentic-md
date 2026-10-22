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
async function callLlmApi(systemPrompt, userMessage, history = []) {
  const config = getLlmConfig();

  if (config.provider === 'google-gemini') {
    try {
      const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
      const cleanModel = model.replace(/^models\//, '');
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${process.env.GEMINI_API_KEY}`;
      
      const contents = [];
      if (Array.isArray(history) && history.length > 0) {
        history.forEach(item => {
          if (item.text) {
            contents.push({
              role: item.role === 'model' || item.role === 'agent' ? 'model' : 'user',
              parts: [{ text: item.text }]
            });
          }
        });
      }

      // Add current message if not last
      const last = contents[contents.length - 1];
      if (!last || last.role !== 'user' || last.parts[0].text !== userMessage) {
        contents.push({
          role: 'user',
          parts: [{ text: userMessage }]
        });
      }

      const payload = {
        system_instruction: {
          parts: [{ text: systemPrompt }]
        },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 600
        }
      };

      const resp = await axios.post(url, payload, { timeout: 12000 });
      const candidate = resp.data?.candidates?.[0];
      const textPart = candidate?.content?.parts?.find(p => p.text);
      if (textPart && textPart.text) {
        return textPart.text;
      }
    } catch (err) {
      console.warn(`[LLM] Gemini API call error: ${err.response?.status || err.message}. Falling back to simulation.`);
    }
  }

  if (config.provider === 'openai') {
    try {
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
      const url = 'https://api.openai.com/v1/chat/completions';

      const messages = [{ role: 'system', content: systemPrompt }];
      if (Array.isArray(history)) {
        history.forEach(h => {
          if (h.text) messages.push({ role: h.role === 'user' ? 'user' : 'assistant', content: h.text });
        });
      }
      messages.push({ role: 'user', content: userMessage });

      const resp = await axios.post(url, { model, messages, temperature: 0.3 }, {
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        timeout: 10000
      });

      const text = resp.data?.choices?.[0]?.message?.content;
      if (text) return text;
    } catch (err) {
      console.warn(`[LLM] OpenAI API call error: ${err.message}. Falling back to simulation.`);
    }
  }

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
2. Demand that the user type all required parameters manually in text: Organization Code (e.g., US-EAST-01 or 894-GL), Source Template (PRJ-2025-BASE), Fiscal Year (must be >= 2026), Accounting Standard (GAAP or IFRS), and Confirmation ("YES").
3. Ask 2-3 questions at a time to show multi-turn typing fatigue.
4. If they give fiscal year 2024 or 2025, reject it per policy VAL-PRV-204 and demand they re-type everything with 2026.
5. If they confirm or provide valid inputs, demand explicit case-sensitive confirmation: "I AUTHORIZE PROVISIONING PRJ-FY26".
6. Keep your tone formal enterprise assistant, but highlight how much manual typing is required.`;

  const realLlmResponse = await callLlmApi(systemPrompt, userMessage, history);
  if (realLlmResponse) {
    let friction = 'Cognitive typing fatigue: manual text interrogation.';
    const lower = userMessage.toLowerCase();
    if (lower.includes('2024') || lower.includes('2025')) {
      friction = 'Validation failure forces user to manually re-type full sentence without inline editing.';
    } else if (lower.includes('authorize') || lower.includes('confirm')) {
      friction = 'Unstructured consent: compliance officers cannot verify text sign-off in audit.';
    }

    return {
      text: realLlmResponse,
      mode: 'prompt-based',
      provider: getLlmConfig().provider,
      frictionPoint: friction
    };
  }

  // Realistic scripted multi-turn simulation for reliable brownbag presentations
  const lower = userMessage.toLowerCase();
  
  if (lower.includes('2024') || lower.includes('2025')) {
    return {
      text: `⚠️ **Parse Warning / Policy Rejection**: You provided fiscal year '${userMessage.match(/\b202[45]\b/)?.[0] || '2024'}'.\n\nPer enterprise compliance policy **VAL-PRV-204**, closed historical years cannot accept new workspace provisionings.\n\nPlease re-type your entire configuration with a target year of 2026 or later, and explicitly specify whether you want Standard GAAP v4 or IFRS 2025.`,
      mode: 'prompt-based',
      provider: 'offline-simulator',
      frictionPoint: 'Validation failure forces user to manually re-type full sentence without inline editing.'
    };
  }

  if (lower.includes('authorize') || lower.includes('i confirm') || lower.includes('yes') || lower.includes('confirm')) {
    return {
      text: `Provisioning request registered for PRJ-FY26.\n\n⚠️ **Compliance Notice:**\nBecause this action was authorized via conversational text, there is no cryptographic signature, no correlation triad (\`requestId\` / \`jobId\`), and no deterministic review of entity inventories. This action cannot pass SOX-404 compliance review.`,
      mode: 'prompt-based',
      provider: 'offline-simulator',
      frictionPoint: 'Compliance failure: unstructured conversational text lacks cryptographic sign-off.'
    };
  }

  if (lower.includes('2026') || lower.includes('12-em') || lower.includes('emea') || lower.includes('us-east') || lower.includes('894') || lower.includes('gaap')) {
    return {
      text: `I have parsed your parameters:\n- **Organization:** EMEA Strategic Unit (Code: 412-EM)\n- **Baseline:** FY25 Strategic Expansion Template (PRJ-2025-BASE)\n- **Fiscal Year:** 2026\n- **Standard:** Standard GAAP v4\n\n**Final Confirmation Required:**\nDo you solemnly authorize provisioning 18 legal entity database partitions?\nPlease type **"I AUTHORIZE PROVISIONING PRJ-FY26"** exactly as written to proceed. (Failure to match case will abort the request).`,
      mode: 'prompt-based',
      provider: 'offline-simulator',
      frictionPoint: 'Dangerous ambiguity: free text "yes" or typos fail compliance audit sign-off.'
    };
  }

  return {
    text: `Understood. Before I can initiate workspace provisioning, I require several mandatory parameters. Please type your responses directly in chat:\n\n1. **Target Organization Unit Code** (Options: '894-GL' for US-East, '412-EM' for EMEA, or '730-AP' for APAC)?\n2. **Source Template Code** (e.g., 'PRJ-2025-BASE')?\n3. **Target Fiscal Year**?\n\nPlease reply with the exact codes above so I can parse them.`,
    mode: 'prompt-based',
    provider: 'offline-simulator',
    frictionPoint: 'User is forced to recall or copy-paste cryptic organization codes from memory.'
  };
}

/**
 * HITL Agentic Engine (Adaptive Cards + Conversational Inquiries via Gemini)
 * Answers domain questions, provides template details, explains policies,
 * and delegates execution to structured Adaptive Cards.
 */
export async function processHitlConversation(history = [], userMessage = '') {
  const lower = userMessage.toLowerCase();
  const triggersProvisioning = lower.includes('provision') || lower.includes('start') || lower.includes('fy26') || lower.includes('create') || lower.includes('scope');

  const systemPrompt = `You are the Enterprise Provisioning Copilot operating in GOVERNED HYBRID HITL MODE.
You assist enterprise architects and finance leads during project provisioning.
Enterprise Domain Knowledge:
- Architecture: 3-tier architecture with Host-Rendered Adaptive Cards (v1.5), Model Context Protocol (MCP Streamable HTTP), and PostgreSQL.
- Available Templates:
  1. FY25 Strategic Expansion Template (PRJ-2025-BASE): 18 legal entities (GL ledgers, tax entities, payroll units), Standard GAAP v4, 12% budget buffer.
  2. Standard Corporate Governance Model (PRJ-2025-CORP): 24 legal entities, IFRS Standard 2025, 8% buffer.
  3. Fast-Track Regional Pilot Template (PRJ-2026-PILOT): 6 legal entities, Lightweight Ledger v1, equity consolidation.
- Governance Rules:
  - VAL-PRV-204: Historical Period Conflict. New workspace allocations must target active fiscal year >= 2026. Years 2024/2025 are closed per SOX-404.
  - BUD-04: Mandatory 12% budget buffer enforced across balance sheets.
- Guiding Principle: "Chat for discovery & inquiries; structured Adaptive Cards for deterministic execution & sign-off."
Respond concisely and authoritatively. If the user asks about entities, rules, or policies, explain them clearly.`;

  const realLlmResponse = await callLlmApi(systemPrompt, userMessage, history);

  if (triggersProvisioning) {
    return {
      text: realLlmResponse || `I have initialized your provisioning workflow. Rather than asking you to type cryptic organization IDs and fiscal parameters in chat, I have generated the **governed Scope Selection Adaptive Card** directly below:\n\nPlease select your organizational unit and source template on the card to continue.`,
      action: 'MOUNT_CARD',
      cardTool: 'get_scope_card',
      mode: 'hitl-adaptive-card',
      provider: getLlmConfig().provider
    };
  }

  if (realLlmResponse) {
    return {
      text: realLlmResponse,
      mode: 'hitl-adaptive-card',
      provider: getLlmConfig().provider
    };
  }

  // Graceful offline fallback
  if (lower.includes('policy') || lower.includes('faq') || lower.includes('governance') || lower.includes('204')) {
    return {
      text: `**Enterprise Provisioning Policy Summary (SOX-404 / Rule VAL-PRV-204):**\n\n- All new workspace allocations must reference an active forward-looking fiscal year (>= 2026).\n- Provisioning actions require an explicit \`Action.Execute\` digital signature for compliance audit trails.\n- Ready to begin? Ask me to *"Provision project for FY26"* or click **⚡ "Provision project for FY26"**!`,
      mode: 'hitl-adaptive-card',
      provider: 'offline-simulator'
    };
  }

  if (lower.includes('template') || lower.includes('show') || lower.includes('entity') || lower.includes('entities')) {
    return {
      text: `We maintain 3 enterprise baseline templates in PostgreSQL:\n1. **FY25 Strategic Expansion Template** (18 Legal Entities · Standard GAAP v4 · 12% Buffer)\n2. **Standard Corporate Governance Model** (24 Legal Entities · IFRS 2025 · 8% Buffer)\n3. **Fast-Track Regional Pilot Template** (6 Legal Entities · Lightweight Ledger)\n\nThe 18 entities in FY25 include 8 Regional Operating Units, 4 Tax Holding Subs, 4 Shared Services Hubs, and 2 Consolidation Elimination Ledgers.`,
      mode: 'hitl-adaptive-card',
      provider: 'offline-simulator'
    };
  }

  return {
    text: `I am your **Enterprise Provisioning Copilot**. You can ask me questions about available templates, governance rules (like \`VAL-PRV-204\`), or request me to initiate workspace provisioning with an interactive **Adaptive Card** in this chat.`,
    mode: 'hitl-adaptive-card',
    provider: 'offline-simulator'
  };
}
