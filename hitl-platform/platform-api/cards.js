/**
 * Authoritative Adaptive Card Generators (Spec 1.5)
 * Generated deterministically by the Domain Platform API
 */

export function createScopeCard(organizations) {
  const choices = organizations.map(org => ({
    title: `${org.name} — Code: ${org.code} (${org.region})`,
    value: org.id
  }));

  return {
    $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
    type: "AdaptiveCard",
    version: "1.5",
    cardKind: "scope",
    body: [
      {
        type: "Container",
        style: "emphasis",
        bleed: true,
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [{ type: "TextBlock", text: "🏢", size: "Large" }]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Enterprise Provisioning Scope", weight: "Bolder", size: "Medium" },
                  { type: "TextBlock", text: "Human-in-the-Loop Governance · Step 1 of 3", isSubtle: true, spacing: "None" }
                ]
              }
            ]
          }
        ]
      },
      {
        type: "TextBlock",
        text: "Select the legal organizational unit and portfolio boundary for this project allocation:",
        wrap: true,
        spacing: "Medium"
      },
      {
        type: "Input.ChoiceSet",
        id: "organizationId",
        label: "Target Organization Unit",
        isRequired: true,
        value: choices[0]?.value || "US-EAST-01",
        choices: choices
      },
      {
        type: "Input.ChoiceSet",
        id: "sourceTemplateId",
        label: "Source Template / Baseline",
        value: "TMP-2025-BASE",
        choices: [
          { title: "FY25 Strategic Expansion Template (18 Entities · Standard GAAP v4)", value: "TMP-2025-BASE" },
          { title: "Standard Corporate Governance Model (24 Entities · IFRS 2025)", value: "TMP-2025-CORP" },
          { title: "Fast-Track Regional Pilot Template (6 Entities · Lightweight)", value: "TMP-2026-PILOT" }
        ]
      }
    ],
    actions: [
      {
        type: "Action.Execute",
        title: "Next: Review Plan & Constraints →",
        verb: "selectScope",
        style: "positive"
      }
    ]
  };
}

export function createPlanReviewCard(plan, options = {}) {
  const isValidationSuccess = options.isValidated;

  return {
    $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
    type: "AdaptiveCard",
    version: "1.5",
    cardKind: "planReview",
    body: [
      {
        type: "Container",
        style: isValidationSuccess ? "good" : "emphasis",
        bleed: true,
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [{ type: "TextBlock", text: isValidationSuccess ? "✅" : "📋", size: "Large" }]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Review Project Configuration Plan", weight: "Bolder", size: "Medium" },
                  { 
                    type: "TextBlock", 
                    text: isValidationSuccess ? "Pre-flight validation passed · Ready for execution" : "Audit Evidence Review · Deterministic Sign-Off Required", 
                    isSubtle: true, 
                    spacing: "None" 
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        type: "FactSet",
        spacing: "Medium",
        facts: [
          { title: "Target Workspace:", value: plan.targetName || "FY26-Strategic-Expansion-NorthAmerica" },
          { title: "Organization Unit:", value: plan.organizationId || "Global Operations (US-East)" },
          { title: "Base Template:", value: plan.sourceTemplateName || "FY25 Strategic Expansion Template" },
          { title: "Accounting Standard:", value: plan.accountingStandard || "Standard GAAP v4" },
          { title: "Included Entities:", value: `${plan.entitiesCount || 18} Legal Entities` },
          { title: "Budget Buffer:", value: "12% Enforced (Rule BUD-04)" }
        ]
      },
      {
        type: "Container",
        separator: true,
        spacing: "Medium",
        items: [
          {
            type: "TextBlock",
            text: "Target Fiscal Year (Governed Input):",
            weight: "Bolder"
          },
          {
            type: "TextBlock",
            text: "Enterprise policy requires a forward-looking active fiscal year (>= 2026). Input 2024 to test validation rule enforcement.",
            isSubtle: true,
            wrap: true,
            size: "Small"
          },
          {
            type: "Input.Text",
            id: "fiscalYear",
            value: String(plan.fiscalYear || "2026"),
            placeholder: "e.g. 2026",
            isRequired: true
          },
          {
            type: "Input.Text",
            id: "targetName",
            label: "Target Project Name",
            value: plan.targetName || "FY26-Strategic-Expansion-NorthAmerica",
            isRequired: true
          }
        ]
      }
    ],
    actions: [
      {
        type: "Action.Execute",
        title: "🔍 Soft-Validate Inputs",
        verb: "validate"
      },
      {
        type: "Action.Execute",
        title: "🛡️ Authorize & Execute Provisioning",
        verb: "execute",
        style: "positive"
      }
    ]
  };
}

export function createValidationFailureCard(error, currentValues = {}) {
  return {
    $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
    type: "AdaptiveCard",
    version: "1.5",
    cardKind: "validationFailure",
    body: [
      {
        type: "Container",
        style: "attention",
        bleed: true,
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [{ type: "TextBlock", text: "⚠️", size: "Large" }]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { type: "TextBlock", text: "Validation Policy Failure", weight: "Bolder", size: "Medium", color: "Attention" },
                  { type: "TextBlock", text: `Rule Violation: ${error.code || 'VAL-PRV-204'}`, isSubtle: true, spacing: "None" }
                ]
              }
            ]
          }
        ]
      },
      {
        type: "TextBlock",
        text: error.message || "Fiscal year overlaps with closed historical ledger. Target year must be 2026 or later.",
        wrap: true,
        spacing: "Medium",
        color: "Attention",
        weight: "Bolder"
      },
      {
        type: "TextBlock",
        text: "💡 Remediation Guidance: Closed fiscal years cannot accept new workspace provisionings per Financial Compliance standard SOX-404. Please correct the target fiscal year below and re-validate:",
        wrap: true,
        isSubtle: true
      },
      {
        type: "Input.Text",
        id: "fiscalYear",
        label: "Corrected Fiscal Year",
        value: "2026",
        placeholder: "Enter 2026 or later"
      },
      {
        type: "Input.Text",
        id: "targetName",
        label: "Target Project Name",
        value: currentValues.targetName || "FY26-Strategic-Expansion-NorthAmerica"
      }
    ],
    actions: [
      {
        type: "Action.Execute",
        title: "🔄 Re-Validate & Return to Plan",
        verb: "validate",
        style: "positive"
      }
    ]
  };
}

export function createProgressCard(job) {
  const isFinished = job.status === 'FINISHED';
  const isFailed = job.status === 'FAILED';

  return {
    $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
    type: "AdaptiveCard",
    version: "1.5",
    cardKind: "jobProgress",
    body: [
      {
        type: "Container",
        style: isFinished ? "good" : (isFailed ? "attention" : "emphasis"),
        bleed: true,
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "auto",
                items: [{ type: "TextBlock", text: isFinished ? "🎉" : (isFailed ? "❌" : "⚙️"), size: "Large" }]
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  { 
                    type: "TextBlock", 
                    text: isFinished ? "Provisioning Completed Successfully" : (isFailed ? "Provisioning Failed" : "Provisioning in Progress"), 
                    weight: "Bolder", 
                    size: "Medium" 
                  },
                  { 
                    type: "TextBlock", 
                    text: `Durable Request ID: ${job.requestId}`, 
                    isSubtle: true, 
                    spacing: "None" 
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        type: "TextBlock",
        text: `Status: **${job.status}** (${job.progressPercent || 0}%) — ${job.currentStep || 'Initializing worker pipeline'}`,
        spacing: "Medium",
        wrap: true
      },
      {
        type: "FactSet",
        facts: [
          { title: "Correlation Job ID:", value: job.jobId || "N/A" },
          { title: "App Surface ID:", value: job.appId || "N/A" },
          { title: "Target Workspace:", value: job.targetName || "PRJ-FY26-EXPANSION" },
          { title: "Worker Status:", value: isFinished ? "18 Entities Cloned & Active" : "Asynchronous Queue Active" }
        ]
      }
    ],
    actions: isFinished ? [
      {
        type: "Action.Execute",
        title: "📦 Download Audit Package (.json)",
        verb: "downloadAudit"
      },
      {
        type: "Action.Execute",
        title: "🔄 Start Another Provisioning",
        verb: "resetFlow"
      }
    ] : [
      {
        type: "Action.Execute",
        title: "⚡ Manual Refresh",
        verb: "poll"
      }
    ]
  };
}
