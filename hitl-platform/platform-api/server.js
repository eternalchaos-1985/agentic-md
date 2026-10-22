import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import {
  initDb,
  getDbStatus,
  getOrganizations,
  getTemplates,
  savePlan,
  saveJob,
  updateJobProgress,
  getJob,
  recordAuditLog,
  getRecentAuditLogs,
  saveComparisonMetrics,
  getComparisonMetrics
} from './db.js';

import {
  createScopeCard,
  createPlanReviewCard,
  createValidationFailureCard,
  createProgressCard
} from './cards.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from root or local
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PLATFORM_API_PORT || 5000;

app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[Platform-API] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

// Initialize DB on boot
await initDb();

// 1. System Health & Diagnostics
app.get('/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    service: 'domain-platform-api',
    db: getDbStatus(),
    timestamp: new Date().toISOString()
  });
});

// 2. Fetch Organizations & Templates (Raw entities)
app.get('/api/v1/organizations', async (req, res) => {
  try {
    const orgs = await getOrganizations();
    res.json(orgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/templates', async (req, res) => {
  try {
    const templates = await getTemplates();
    res.json(templates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. HITL Card Generation: Scope Picker
app.get('/api/v1/provisioning/cards/scope', async (req, res) => {
  try {
    const orgs = await getOrganizations();
    const card = createScopeCard(orgs);

    await recordAuditLog({
      actionVerb: 'GENERATE_SCOPE_CARD',
      payload: { orgCount: orgs.length },
      statusCode: 200
    });

    res.json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Soft-Validation & Plan Review Card Endpoint
app.post('/api/v1/provisioning/plan', async (req, res) => {
  const {
    organizationId = 'US-EAST-01',
    sourceTemplateId = 'TMP-2025-BASE',
    fiscalYear = '2026',
    targetName = 'FY26-Strategic-Expansion-NorthAmerica'
  } = req.body;

  const fy = parseInt(fiscalYear, 10);
  const planId = 'plan-' + Math.random().toString(36).substring(2, 9);

  // Business Rule: VAL-PRV-204 (Historical Fiscal Year Conflict)
  if (isNaN(fy) || fy < 2026) {
    const errorDetails = {
      code: 'VAL-PRV-204',
      message: `Fiscal year '${fiscalYear}' conflicts with closed historical financial ledger. New enterprise provisionings mandate target year >= 2026.`
    };

    const failCard = createValidationFailureCard(errorDetails, { targetName, fiscalYear });

    await recordAuditLog({
      actionVerb: 'SOFT_VALIDATION_FAILED',
      payload: { rule: 'VAL-PRV-204', inputYear: fiscalYear, targetName },
      statusCode: 422
    });

    return res.status(422).json({
      status: 'VALIDATION_FAILED',
      cardKind: 'validationFailure',
      error: errorDetails,
      card: failCard
    });
  }

  // Soft-validation Passed!
  const plan = {
    id: planId,
    targetName,
    organizationId,
    sourceTemplateId,
    sourceTemplateName: 'FY25 Strategic Expansion Template',
    fiscalYear: fy,
    entitiesCount: 18,
    accountingStandard: 'Standard GAAP v4',
    budgetEnforced: true,
    status: 'VALIDATED'
  };

  await savePlan(plan);
  const planCard = createPlanReviewCard(plan, { isValidated: true });

  await recordAuditLog({
    actionVerb: 'PLAN_VALIDATED',
    payload: { planId, fiscalYear: fy, targetName },
    statusCode: 200
  });

  res.json({
    status: 'PLAN_READY',
    cardKind: 'planReview',
    plan,
    card: planCard
  });
});

// 5. Execution Endpoint: Authorize & Launch Background Provisioning
app.post('/api/v1/projects/provisioning/execute', async (req, res) => {
  const {
    jobId = 'job-' + Date.now(),
    appId = 'app-ui-01',
    organizationId = 'US-EAST-01',
    fiscalYear = '2026',
    targetName = 'FY26-Strategic-Expansion-NorthAmerica',
    planId
  } = req.body;

  const requestId = 'req-' + Math.random().toString(36).substring(2, 9).toUpperCase();

  const initialJob = {
    requestId,
    jobId,
    appId,
    planId,
    targetName,
    status: 'RUNNING',
    progressPercent: 12,
    currentStep: 'Allocating PostgreSQL multi-tenant schema partitions',
    startedAt: new Date(),
    correlation: { jobId, appId, requestId }
  };

  await saveJob(initialJob);

  await recordAuditLog({
    requestId,
    actionVerb: 'EXECUTE_PROVISIONING_AUTHORIZED',
    payload: { jobId, appId, organizationId, fiscalYear, targetName },
    statusCode: 202
  });

  // Asynchronous Worker Pipeline Simulation
  setTimeout(async () => {
    await updateJobProgress(requestId, {
      progressPercent: 42,
      status: 'RUNNING',
      currentStep: 'Cloning 18 legal entity balance sheets & GL ledgers'
    });
  }, 1800);

  setTimeout(async () => {
    await updateJobProgress(requestId, {
      progressPercent: 78,
      status: 'RUNNING',
      currentStep: 'Configuring Entra ID security scopes & audit telemetry'
    });
  }, 3600);

  setTimeout(async () => {
    await updateJobProgress(requestId, {
      progressPercent: 100,
      status: 'FINISHED',
      currentStep: 'Provisioning completed successfully. All 18 entities healthy.'
    });
  }, 5400);

  const progressCard = createProgressCard(initialJob);

  res.status(202).json({
    requestId,
    correlation: { jobId, appId },
    status: 'Accepted',
    message: 'Provisioning job accepted and dispatched to background pipeline.',
    cardKind: 'jobProgress',
    card: progressCard
  });
});

// 6. REST Status Polling Endpoint
app.get('/api/v1/jobs/:requestId/progress', async (req, res) => {
  const { requestId } = req.params;
  const job = await getJob(requestId);

  if (!job) {
    return res.status(404).json({ error: `Job with requestId ${requestId} not found` });
  }

  const isTerminal = job.status === 'FINISHED' || job.status === 'FAILED';
  const progressCard = createProgressCard(job);

  res.json({
    requestId: job.request_id || job.requestId,
    progress: job.progress_percent ?? job.progressPercent,
    status: job.status,
    currentStep: job.current_step || job.currentStep,
    terminal: isTerminal,
    card: progressCard
  });
});

// 7. Full Diagnostics Package Download
app.get('/api/v1/jobs/:requestId/diagnostics', async (req, res) => {
  const { requestId } = req.params;
  const job = await getJob(requestId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  const logs = await getRecentAuditLogs(10);

  const diagnosticsPackage = {
    exportVersion: '1.0.0',
    exportTimestamp: new Date().toISOString(),
    governanceStandard: 'SOC-2 / SOX-404 Audit Evidence',
    correlationTriad: {
      jobId: job.job_id || job.jobId,
      appId: job.app_id || job.appId,
      requestId: job.request_id || job.requestId
    },
    jobSummary: job,
    auditTrail: logs.filter(l => l.request_id === requestId || !l.request_id),
    signature: 'SHA256:' + Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2)
  };

  res.setHeader('Content-Disposition', `attachment; filename="diagnostics-${requestId}.json"`);
  res.json(diagnosticsPackage);
});

// 8. Audit Logs Query Endpoint
app.get('/api/v1/audit/logs', async (req, res) => {
  try {
    const logs = await getRecentAuditLogs(30);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 9. Comparison Analytics
app.post('/api/v1/analytics/comparison', async (req, res) => {
  try {
    const record = await saveComparisonMetrics(req.body);
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/analytics/comparison', async (req, res) => {
  try {
    const stats = await getComparisonMetrics();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 [Domain Platform API] running on http://localhost:${PORT}`);
  console.log(`   - Scope Card: http://localhost:${PORT}/api/v1/provisioning/cards/scope`);
  console.log(`   - Health:     http://localhost:${PORT}/health`);
  console.log(`=======================================================`);
});
