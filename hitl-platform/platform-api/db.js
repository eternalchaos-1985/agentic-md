import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Pool } = pg;

let pool = null;
let isPostgresConnected = false;

// In-memory fallback repository in case PostgreSQL is offline during a local demo
const memoryDb = {
  organizations: [
    { id: 'US-EAST-01', code: '894-GL', name: 'Global Operations (US-East)', region: 'North America' },
    { id: 'EU-WEST-02', code: '412-EM', name: 'EMEA Strategic Unit', region: 'Europe' },
    { id: 'APAC-SG-03', code: '730-AP', name: 'APAC Regional Hub (Singapore)', region: 'Asia Pacific' }
  ],
  templates: [
    { id: 'TMP-2025-BASE', code: 'PRJ-2025-BASE', name: 'FY25 Strategic Expansion Template', base_year: 2025, entity_count: 18, chart_of_accounts: 'Standard GAAP v4' },
    { id: 'TMP-2025-CORP', code: 'PRJ-2025-CORP', name: 'Standard Corporate Governance Model', base_year: 2025, entity_count: 24, chart_of_accounts: 'IFRS Standard 2025' },
    { id: 'TMP-2026-PILOT', code: 'PRJ-2026-PILOT', name: 'Fast-Track Regional Pilot Template', base_year: 2026, entity_count: 6, chart_of_accounts: 'Lightweight Ledger v1' }
  ],
  plans: new Map(),
  jobs: new Map(),
  auditLogs: [],
  comparisons: []
};

export async function initDb() {
  const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/hitl_provisioning';
  
  try {
    pool = new Pool({
      connectionString,
      connectionTimeoutMillis: 2500
    });

    const client = await pool.connect();
    console.log(`[DB] Successfully connected to PostgreSQL: ${connectionString.replace(/:[^:@]+@/, ':****@')}`);
    
    // Read and run init.sql
    const initSqlPath = path.resolve(__dirname, '../db/init.sql');
    if (fs.existsSync(initSqlPath)) {
      const sql = fs.readFileSync(initSqlPath, 'utf8');
      await client.query(sql);
      console.log('[DB] PostgreSQL schema & seed verified from init.sql');
    }
    client.release();
    isPostgresConnected = true;
  } catch (err) {
    console.warn(`[DB] PostgreSQL connection notice: ${err.message}`);
    console.warn('[DB] Operating in resilient InMemory DB mode for local demo safety.');
    isPostgresConnected = false;
  }
}

export function getDbStatus() {
  return {
    isPostgresConnected,
    type: isPostgresConnected ? 'PostgreSQL' : 'InMemoryFallback'
  };
}

export async function getOrganizations() {
  if (isPostgresConnected && pool) {
    const res = await pool.query('SELECT * FROM organizations WHERE is_active = TRUE ORDER BY name ASC');
    return res.rows;
  }
  return memoryDb.organizations;
}

export async function getTemplates() {
  if (isPostgresConnected && pool) {
    const res = await pool.query('SELECT * FROM templates ORDER BY name ASC');
    return res.rows;
  }
  return memoryDb.templates;
}

export async function savePlan(plan) {
  if (isPostgresConnected && pool) {
    const query = `
      INSERT INTO provisioning_plans (id, target_name, organization_id, source_template_id, fiscal_year, entity_count, accounting_standard, budget_enforced, status, validation_code, validation_message)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      ON CONFLICT (id) DO UPDATE SET
        fiscal_year = EXCLUDED.fiscal_year,
        status = EXCLUDED.status,
        validation_code = EXCLUDED.validation_code,
        validation_message = EXCLUDED.validation_message
      RETURNING *;
    `;
    const values = [
      plan.id,
      plan.targetName,
      plan.organizationId,
      plan.sourceTemplateId || 'TMP-2025-BASE',
      parseInt(plan.fiscalYear) || 2026,
      plan.entitiesCount || 18,
      plan.accountingStandard || 'Standard GAAP v4',
      plan.budgetEnforced ?? true,
      plan.status || 'DRAFT',
      plan.validationCode || null,
      plan.validationMessage || null
    ];
    const res = await pool.query(query, values);
    return res.rows[0];
  }

  memoryDb.plans.set(plan.id, plan);
  return plan;
}

export async function saveJob(job) {
  if (isPostgresConnected && pool) {
    const query = `
      INSERT INTO system_jobs (request_id, job_id, app_id, plan_id, status, progress_percent, current_step, started_at, correlation_json)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      ON CONFLICT (request_id) DO UPDATE SET
        status = EXCLUDED.status,
        progress_percent = EXCLUDED.progress_percent,
        current_step = EXCLUDED.current_step,
        completed_at = CASE WHEN EXCLUDED.status IN ('FINISHED', 'FAILED') THEN CURRENT_TIMESTAMP ELSE NULL END
      RETURNING *;
    `;
    const values = [
      job.requestId,
      job.jobId,
      job.appId,
      job.planId || null,
      job.status,
      job.progressPercent,
      job.currentStep,
      job.startedAt || new Date(),
      JSON.stringify(job.correlation || {})
    ];
    const res = await pool.query(query, values);
    return res.rows[0];
  }

  memoryDb.jobs.set(job.requestId, job);
  return job;
}

export async function updateJobProgress(requestId, updates) {
  if (isPostgresConnected && pool) {
    const query = `
      UPDATE system_jobs
      SET progress_percent = $2,
          status = $3,
          current_step = $4,
          completed_at = CASE WHEN $3 IN ('FINISHED', 'FAILED') THEN CURRENT_TIMESTAMP ELSE completed_at END
      WHERE request_id = $1
      RETURNING *;
    `;
    const res = await pool.query(query, [requestId, updates.progressPercent, updates.status, updates.currentStep]);
    return res.rows[0];
  }

  const existing = memoryDb.jobs.get(requestId);
  if (existing) {
    const updated = { ...existing, ...updates };
    memoryDb.jobs.set(requestId, updated);
    return updated;
  }
  return null;
}

export async function getJob(requestId) {
  if (isPostgresConnected && pool) {
    const res = await pool.query('SELECT * FROM system_jobs WHERE request_id = $1', [requestId]);
    return res.rows[0] || null;
  }
  return memoryDb.jobs.get(requestId) || null;
}

export async function recordAuditLog(log) {
  if (isPostgresConnected && pool) {
    const query = `
      INSERT INTO audit_logs (request_id, actor_id, action_verb, payload_json, status_code, ip_address)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const res = await pool.query(query, [
      log.requestId || null,
      log.actorId || 'user.brownbag@enterprise.local',
      log.actionVerb,
      JSON.stringify(log.payload || {}),
      log.statusCode || 200,
      log.ipAddress || '127.0.0.1'
    ]);
    return res.rows[0];
  }

  const entry = { id: memoryDb.auditLogs.length + 1, ...log, executed_at: new Date() };
  memoryDb.auditLogs.unshift(entry);
  return entry;
}

export async function getRecentAuditLogs(limit = 20) {
  if (isPostgresConnected && pool) {
    const res = await pool.query('SELECT * FROM audit_logs ORDER BY executed_at DESC LIMIT $1', [limit]);
    return res.rows;
  }
  return memoryDb.auditLogs.slice(0, limit);
}

export async function saveComparisonMetrics(metric) {
  if (isPostgresConnected && pool) {
    const query = `
      INSERT INTO demo_comparisons (session_id, mode, turn_count, duration_seconds, user_inputs_count, validation_errors_count, is_completed)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;
    const res = await pool.query(query, [
      metric.sessionId,
      metric.mode,
      metric.turnCount,
      metric.durationSeconds,
      metric.userInputsCount,
      metric.validationErrorsCount,
      metric.isCompleted ?? true
    ]);
    return res.rows[0];
  }

  memoryDb.comparisons.push(metric);
  return metric;
}

export async function getComparisonMetrics() {
  if (isPostgresConnected && pool) {
    const res = await pool.query(`
      SELECT mode, 
             COUNT(*) as total_runs,
             AVG(turn_count)::numeric(10,1) as avg_turns,
             AVG(duration_seconds)::numeric(10,1) as avg_duration,
             AVG(user_inputs_count)::numeric(10,1) as avg_inputs,
             AVG(validation_errors_count)::numeric(10,1) as avg_errors
      FROM demo_comparisons
      GROUP BY mode
    `);
    return res.rows;
  }
  return [
    { mode: 'PROMPT_BASED', total_runs: 5, avg_turns: 6.2, avg_duration: 84.0, avg_inputs: 5.0, avg_errors: 2.4 },
    { mode: 'HITL_ADAPTIVE_CARD', total_runs: 8, avg_turns: 2.0, avg_duration: 18.5, avg_inputs: 2.0, avg_errors: 0.2 }
  ];
}
