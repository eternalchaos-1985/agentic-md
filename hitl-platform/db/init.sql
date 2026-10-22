-- PostgreSQL Schema for HITL Adaptive Cards Brownbag Demo
-- Database: hitl_provisioning

CREATE TABLE IF NOT EXISTS organizations (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    region VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS templates (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    base_year INT NOT NULL,
    entity_count INT NOT NULL,
    chart_of_accounts VARCHAR(100) NOT NULL,
    config_json JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS provisioning_plans (
    id VARCHAR(50) PRIMARY KEY,
    target_name VARCHAR(150) NOT NULL,
    organization_id VARCHAR(50) REFERENCES organizations(id),
    source_template_id VARCHAR(50) REFERENCES templates(id),
    fiscal_year INT NOT NULL,
    entity_count INT NOT NULL,
    accounting_standard VARCHAR(100) NOT NULL,
    budget_enforced BOOLEAN DEFAULT TRUE,
    status VARCHAR(30) DEFAULT 'DRAFT', -- DRAFT, VALIDATED, FAILED, EXECUTED
    validation_code VARCHAR(50),
    validation_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS system_jobs (
    request_id VARCHAR(50) PRIMARY KEY,
    job_id VARCHAR(50) NOT NULL,
    app_id VARCHAR(50) NOT NULL,
    plan_id VARCHAR(50) REFERENCES provisioning_plans(id),
    status VARCHAR(30) NOT NULL, -- PENDING, RUNNING, FINISHED, FAILED
    progress_percent INT DEFAULT 0,
    current_step VARCHAR(150),
    error_code VARCHAR(50),
    error_message TEXT,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE,
    correlation_json JSONB DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    request_id VARCHAR(50),
    actor_id VARCHAR(100) NOT NULL,
    action_verb VARCHAR(50) NOT NULL,
    payload_json JSONB NOT NULL,
    status_code INT NOT NULL,
    ip_address VARCHAR(50),
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS demo_comparisons (
    id BIGSERIAL PRIMARY KEY,
    session_id VARCHAR(50) NOT NULL,
    mode VARCHAR(20) NOT NULL, -- 'PROMPT_BASED' or 'HITL_ADAPTIVE_CARD'
    turn_count INT NOT NULL,
    duration_seconds INT NOT NULL,
    user_inputs_count INT NOT NULL,
    validation_errors_count INT NOT NULL,
    is_completed BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Enterprise Data
INSERT INTO organizations (id, code, name, region) VALUES
('US-EAST-01', '894-GL', 'Global Operations (US-East)', 'North America')
ON CONFLICT (id) DO NOTHING;

INSERT INTO organizations (id, code, name, region) VALUES
('EU-WEST-02', '412-EM', 'EMEA Strategic Unit', 'Europe')
ON CONFLICT (id) DO NOTHING;

INSERT INTO organizations (id, code, name, region) VALUES
('APAC-SG-03', '730-AP', 'APAC Regional Hub (Singapore)', 'Asia Pacific')
ON CONFLICT (id) DO NOTHING;

INSERT INTO templates (id, code, name, base_year, entity_count, chart_of_accounts, config_json) VALUES
('TMP-2025-BASE', 'PRJ-2025-BASE', 'FY25 Strategic Expansion Template', 2025, 18, 'Standard GAAP v4', '{"currency": "USD", "consolidationMethod": "Full", "budgetBufferPercent": 12}'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO templates (id, code, name, base_year, entity_count, chart_of_accounts, config_json) VALUES
('TMP-2025-CORP', 'PRJ-2025-CORP', 'Standard Corporate Governance Model', 2025, 24, 'IFRS Standard 2025', '{"currency": "EUR", "consolidationMethod": "Proportional", "budgetBufferPercent": 8}'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO templates (id, code, name, base_year, entity_count, chart_of_accounts, config_json) VALUES
('TMP-2026-PILOT', 'PRJ-2026-PILOT', 'Fast-Track Regional Pilot Template', 2026, 6, 'Lightweight Ledger v1', '{"currency": "USD", "consolidationMethod": "Equity", "budgetBufferPercent": 5}'::jsonb)
ON CONFLICT (id) DO NOTHING;
