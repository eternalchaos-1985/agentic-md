"""
Builds a professional, styled Word Document (.docx) for the Brownbag Presentation Script
"""

import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def add_callout(doc, text, title="🗣️ PRESENTER SCRIPT (SAY THIS):", bg_hex="F0F4F8", border_hex="4F46E5"):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    
    cell = table.cell(0, 0)
    cell.width = Inches(6.5)
    set_cell_background(cell, bg_hex)
    set_cell_margins(cell, top=140, bottom=140, left=200, right=200)
    
    # Left border only
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="none"/><w:left w:val="single" w:sz="36" w:space="0" w:color="{border_hex}"/><w:bottom w:val="none"/><w:right w:val="none"/></w:tcBorders>')
    tcPr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(4)
    run_title = p.add_run(title + "\n")
    run_title.bold = True
    run_title.font.name = "Calibri"
    run_title.font.size = Pt(10)
    run_title.font.color.rgb = RGBColor(0x31, 0x2E, 0x81)
    
    run_text = p.add_run(text)
    run_text.italic = True
    run_text.font.name = "Calibri"
    run_text.font.size = Pt(10.5)
    run_text.font.color.rgb = RGBColor(0x1F, 0x29, 0x37)
    
    # Add trailing space after table
    p_after = doc.add_paragraph()
    p_after.paragraph_format.space_before = Pt(2)
    p_after.paragraph_format.space_after = Pt(4)

def add_tech_box(doc, text, title="💡 TECHNICAL ARCHITECTURE INTERJECTION"):
    add_callout(doc, text, title=title, bg_hex="EEF2FF", border_hex="6366F1")

def add_ui_box(doc, text, title="🖥️ LIVE UI ACTION"):
    add_callout(doc, text, title=title, bg_hex="FEF3C7", border_hex="F59E0B")

def main():
    doc = Document()
    
    # Page Margins
    for section in doc.sections:
        section.top_margin = Inches(0.8)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.8)
        section.right_margin = Inches(0.8)
        
    # Styles
    title_p = doc.add_paragraph()
    title_p.paragraph_format.space_before = Pt(0)
    title_p.paragraph_format.space_after = Pt(4)
    title_run = title_p.add_run("Beyond Chat: Enterprise Human-in-the-Loop Agents")
    title_run.font.name = "Calibri"
    title_run.font.size = Pt(22)
    title_run.bold = True
    title_run.font.color.rgb = RGBColor(0x1E, 0x1B, 0x4B)
    
    sub_p = doc.add_paragraph()
    sub_p.paragraph_format.space_after = Pt(14)
    sub_run = sub_p.add_run("Live Brownbag Presentation Script & Presenter Guide (35 Minutes)")
    sub_run.font.name = "Calibri"
    sub_run.font.size = Pt(13)
    sub_run.font.color.rgb = RGBColor(0x4F, 0x46, 0xE5)
    sub_run.bold = True

    # Metadata Block
    meta_p = doc.add_paragraph()
    meta_p.paragraph_format.space_after = Pt(16)
    meta_run = meta_p.add_run(
        "• Core Value Proposition: Chat is for discovery and inquiry; structured UI is for deterministic execution and sign-off.\n"
        "• Stack Under Demonstration: Enterprise Host MFE (Port 3000) · MCP App Host (Port 8080) · Domain Platform API & PostgreSQL (Port 5000) · Gemini 3.5 Flash.\n"
        "• Target Audience: Enterprise Architects, AI Engineers, Solution Architects, Security & Compliance Leads."
    )
    meta_run.font.name = "Calibri"
    meta_run.font.size = Pt(9.5)
    meta_run.font.color.rgb = RGBColor(0x4B, 0x55, 0x63)
    
    doc.add_heading("🧭 Quick Visual Flow Cheat Sheet", level=1)
    
    flow_steps = [
        ("Step 1", "Show Header & Live Scorecard Bar (keystroke & turn counters)."),
        ("Step 2", "Left Panel -> Click Chip 1 ('Provision project for FY26') to show text interrogation."),
        ("Step 3", "Left Panel -> Click Chip 2 (Test Error: Year 2024) to show full-prompt retyping pain."),
        ("Step 4", "Left Panel -> Click Chip 3 & 4 to show fragile text confirmation ('I AUTHORIZE...')."),
        ("Step 5", "Right Panel -> Regular Chat: Click 'What templates & entities are available?' (Gemini answers in feed)."),
        ("Step 6", "Right Panel -> Regular Chat: Click 'Why is fiscal year 2024 restricted?' (Gemini explains policy)."),
        ("Step 7", "Right Panel -> Click '⚡ Provision project for FY26' -> Scope Card mounts directly inline in chat!"),
        ("Step 8", "Right Panel -> Inline Card: Select Organization & Template -> Click 'Next: Review Plan' (transitions inline)."),
        ("Step 9", "Right Panel -> Test Rule VAL-PRV-204 (Soft-Validation Error banner inside card) & ask Gemini in chat below."),
        ("Step 10", "Right Panel -> Inline Card: Correct to 2026 -> Green Validation Banner -> Click 'Authorize & Execute'."),
        ("Step 11", "Right Panel -> Inline Card: REST Polling advances (12% -> 100%) -> Download Audit Package (.json)."),
        ("Step 12", "Top Right -> Open '🔍 Protocol & Audit Inspector' to show Triad & PostgreSQL records.")
    ]
    
    table = doc.add_table(rows=1, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr = table.rows[0].cells
    hdr[0].text = "Timeline"
    hdr[1].text = "Presenter Action & Visual State"
    set_cell_background(hdr[0], "1E293B")
    set_cell_background(hdr[1], "1E293B")
    for cell in hdr:
        for p in cell.paragraphs:
            for r in p.runs:
                r.font.bold = True
                r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
                r.font.size = Pt(9.5)
                
    for step, desc in flow_steps:
        row = table.add_row().cells
        row[0].text = step
        row[1].text = desc
        row[0].width = Inches(1.2)
        row[1].width = Inches(5.3)
        set_cell_background(row[0], "F8FAFC")
        for cell in row:
            for p in cell.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(9)
                    
    doc.add_paragraph().paragraph_format.space_after = Pt(12)
    
    # ACT I
    doc.add_heading("🎬 Act I: The Enterprise Dilemma & UI Framing (0:00 – 0:05)", level=1)
    add_ui_box(doc, "Open http://localhost:3000 in Chrome/Edge in full screen (F11). Point the laser pointer at the header badges: 'PostgreSQL Active', 'MCP Streamable HTTP', and 'LLM: google-gemini (AIza...Xd-g)'.")
    add_callout(doc, 
        '"Good morning / afternoon everyone. Welcome to today’s brownbag: Beyond Chat: Building Enterprise Human-in-the-Loop Agents with Adaptive Cards and the Model Context Protocol.\n\n'
        'Over the past two years, almost every enterprise has built natural language chatbots. For summarizing PDFs, drafting emails, and open-ended Q&A, chat feels magical.\n\n'
        'However, the moment we ask an AI agent to do something high-stakes and consequential—such as provisioning an enterprise financial workspace across 18 legal entities, modifying IAM security roles, or executing database transactions—unstructured chat completely breaks down.\n\n'
        'Why? Because compliance officers, security architects, and auditors cannot accept an LLM inferring permission from vague language like \'Sure, go ahead\'. Regulated enterprise systems mandate deterministic evidence review, strict parameter validation, and an unambiguous sign-off before any write operation is committed.\n\n'
        'Today, on screen, we have a running 3-tier enterprise reference stack designed to compare traditional prompt-based responses against governed Human-in-the-Loop Adaptive Cards."'
    )
    add_tech_box(doc,
        '"Notice our enterprise boundary partitioning: Tier 1 (Port 3000) owns the chat chrome and Adaptive Card rendering engine. Tier 2 (Port 8080) speaks Model Context Protocol over Streamable HTTP and correlates session IDs. Tier 3 (Port 5000) owns business rules and PostgreSQL. Crucially, Tier 1 never receives downstream database secrets or super-admin connection strings—all permissions flow via delegated OAuth bearer token pass-through."'
    )

    # ACT II
    doc.add_heading("🎬 Act II: The Pain of Traditional Prompting (0:05 – 0:11)", level=1)
    add_ui_box(doc, "Focus on the Left Column ('Unstructured Prompt-Based Chat'). Click Prompt Chip 1: 'Provision project for FY26'.")
    add_callout(doc,
        '"Let’s look at how most teams attempt this today: pure conversational prompting.\n'
        'The user types: \'Provision project for FY26\'. Look at what the bot does: It prints a wall of text requiring cryptic corporate codes like \'894-GL\'. If the user is on mobile or in a hurry, this cognitive load causes immediate drop-off."'
    )
    add_ui_box(doc, "Click Prompt Chip 2: 'US-East, template BASE, 2024' (Test Error). Show bot demanding manual full retype.")
    add_callout(doc,
        '"The user enters parameters with fiscal year 2024. In our enterprise domain, 2024 is an archived historical fiscal period governed by SOX-404 compliance.\n'
        'Notice how the bot reacts: It rejects the input with rule VAL-PRV-204, but demands: \'Please re-type your entire configuration with a target year of 2026 or later...\'.\n'
        'Because chat is an append-only stream of strings, you cannot edit previous text inline. If parameter #12 is wrong, you have to re-type the whole prompt. Look at our scorecard: keystrokes have spiked past 140 characters!"'
    )
    add_ui_box(doc, "Click Prompt Chip 3: 'Correct year to 2026' and Chip 4: 'I AUTHORIZE PROVISIONING PRJ-FY26'.")
    add_callout(doc,
        '"Finally, the bot demands: \'Please type I AUTHORIZE PROVISIONING PRJ-FY26 exactly as written to proceed\'. If there is a typo or extra whitespace, the entire cycle fails. And worse: When an external auditor asks for proof of sign-off, what do you show them? A messy text transcript? Compliance officers will immediately fail the audit."'
    )

    # ACT III
    doc.add_heading("🎬 Act III: Governed Conversational Copilot with Inline HITL Cards (0:11 – 0:24)", level=1)
    add_ui_box(doc, "Direct attention to the Right Column ('Governed Conversational Copilot (Hybrid HITL)'). Point out that this is a regular unified chat window with discovery chips and message stream.")
    add_callout(doc,
        '"Now let’s look at the modern Human-in-the-Loop pattern. A common misconception is that HITL means replacing chat with rigid forms. It doesn\'t!\n'
        'Notice the right side: It is a regular, unified chat window! Discovery and conversational exploration remain first-class citizens in the exact same chat flow.\n\n'
        'Watch this: while planning my project, I don\'t need to jump to a Wiki or read static documents. I ask questions directly in the chat."'
    )
    add_ui_box(doc, "In the right chat, click discovery chip: '📋 \"What templates & entities are available?\"'.")
    add_callout(doc,
        '"I ask: \'What templates & entities are available?\'. Gemini 3.5 Flash immediately queries our domain knowledge base and returns the itemized breakdown right in the chat feed: 8 Regional Operating Units, 4 Tax Subsidiaries, 4 Shared Services Hubs, and 2 Consolidation Elimination Ledgers.\n'
        'Now let\'s click \'Why is fiscal year 2024 restricted?\'. Gemini explains rule VAL-PRV-204 and SOX-404 financial compliance in natural language.\n'
        'The user gets full conversational flexibility to explore and understand the domain. But when it comes time to execute, we don\'t ask them to type 18 fields. We transition to an interactive card!"'
    )
    add_ui_box(doc, "Click '⚡ \"Provision project for FY26\" (Mount Card)'. Show Scope Card rendered directly inline inside a chat bubble in the stream.")
    add_callout(doc,
        '"Watch what happens: Instead of bombarding the user with 5 sequential text questions like the prompt bot, the Copilot invokes an MCP Streamable HTTP tool called get_scope_card, and embeds an interactive Microsoft Adaptive Card directly inside this chat thread!\n'
        'The card sits right in the chat message bubble! The user doesn\'t leave the conversation. Discovery and execution share the exact same timeline."'
    )
    add_tech_box(doc,
        '"Why host-rendered Adaptive Cards (v1.5) inside chat?\n'
        '1. Zero Bundle Bloat: Pure declarative JSON schemas (~2 KB)—no megabytes of React/Angular web bundles over the wire.\n'
        '2. Native Host Theme & Accessibility: Compiles into native elements inheriting host CSS dark mode and WCAG screen-reader accessibility out of the box.\n'
        '3. Ambient Security: Runs within the host\'s ambient security context—no postMessage attack vectors or iframe credential proxying."'
    )
    add_ui_box(doc, "Inside inline card: Select Global Operations (US-East) -> Click 'Next: Review Plan & Constraints →'. Card advances inline to Plan Review.")
    add_callout(doc,
        '"Notice: Dropdowns populated directly from PostgreSQL. Keystrokes required: Zero. Clicking Next emits a strongly typed Action.Execute payload, updating the card in-place inside the message bubble while recording the state transition in the conversation thread."'
    )
    add_ui_box(doc, "Click '💥 Test Rule VAL-PRV-204'. Yellow error banner appears inside card. Type 'Explain rule VAL-PRV-204' into chat input below.")
    add_callout(doc,
        '"This is our key teaching moment: Fail fast without breaking conversational flow.\n'
        'The Domain API executed a dry-run soft validation using the identical rule engine that runs during execution. It returned an HTTP 422 with a structured validationFailure card. Zero database rows were written. And the user has inline input fields right where the error occurred!\n'
        'And look below the card: I can continue chatting in the exact same thread to ask Gemini why 2024 is closed, without losing my card state or navigation place!\n'
        'Let\'s fix it: I type 2026 and click Re-Validate. The card turns green: Pre-flight Validation Passed."'
    )
    add_ui_box(doc, "Inside green card, click '🛡️ Authorize & Execute Provisioning'. Card transitions to Progress (12% -> 42% -> 78% -> 100%).")
    add_callout(doc,
        '"Now that the plan is validated, I click Authorize & Execute Provisioning. Unlike clicking \'Yes\' in chat, this button click emits a cryptographically verifiable Action.Execute payload with an Idempotency-Key header. The Domain API creates a durable SystemJob in PostgreSQL, issues a unique tracking requestId, and begins asynchronous provisioning."'
    )
    add_tech_box(doc,
        '"Why REST Polling over WebSockets?\n'
        'In cloud container architectures (AWS ECS, Kubernetes), agent runtimes scale horizontally and restart frequently. Stateful WebSockets require sticky load balancers and complex connection draining. Lightweight REST status polling against a cached endpoint is stateless, cloud-native, and immune to container restarts."'
    )
    add_ui_box(doc, "Click '📦 Download Audit Package (.json)'. Show downloaded diagnostics-req-XXXXX.json.")
    add_callout(doc,
        '"At completion, the user clicks Download Audit Package. This JSON package contains the complete tamper-evident audit record: user identity, exact plan reviewed, validation checksum, and execution timestamps—everything an internal auditor needs."'
    )

    # ACT IV
    doc.add_heading("🎬 Act IV: The Architecture & PostgreSQL Inspector (0:24 – 0:30)", level=1)
    add_ui_box(doc, "Click top-right button: '🔍 Protocol & Audit Inspector'. Slide-out drawer opens.")
    add_callout(doc,
        '"Let’s open the hood and inspect the distributed systems state:\n\n'
        '1. The Correlation Triad: jobId (conversation session), appId (mounted card surface instance), and requestId (durable PostgreSQL job GUID). This triad maintains distributed continuity across microservices without passing super-admin tokens.\n\n'
        '2. Live PostgreSQL Audit Trail: These are real records queried directly from our PostgreSQL audit_logs table: GENERATE_SCOPE_CARD (200), SOFT_VALIDATION_FAILED (422), PLAN_VALIDATED (200), and EXECUTE_PROVISIONING_AUTHORIZED (202). Every transition is permanently logged for compliance.\n\n'
        '3. Raw Adaptive Card JSON: Pure declarative JSON from the Domain API—the host never touches database credentials."'
    )

    # ACT V
    doc.add_heading("🎬 Act V: Summary Scorecard & Q&A Defense (0:30 – 0:35)", level=1)
    add_ui_box(doc, "Close the inspector drawer. Point to the Live User-Friendliness Scorecard across the top.")
    add_callout(doc,
        '"To conclude, let’s review our scorecard:\n'
        '• Keystrokes: 226 manual characters in prompt mode vs 0 characters in HITL mode.\n'
        '• Interaction Turns: 6 conversational turns vs 2 structured clicks.\n'
        '• Error Recovery: Manually retyping a paragraph vs instant inline field correction.\n'
        '• Compliance: Ambiguous text consent vs 100% deterministic PostgreSQL records.\n\n'
        'The conclusion is clear: Chat is for discovery; structured UI is for execution. By pairing the Model Context Protocol with host-rendered Adaptive Cards, we bridge the gap between conversational AI and enterprise governance. Thank you!"'
    )
    
    doc.add_heading("🛡️ Audience Q&A Defense Cheat Sheet", level=2)
    qa_items = [
        ("Q1: What stops the agent from doing something unauthorized?",
         "Delegated Token Pass-Through. The agent runtime forwards the user's Entra ID bearer token verbatim to the Domain Platform API. If an unauthorized user attempts an action, the backend immediately throws an HTTP 403 FORBIDDEN."),
        ("Q2: Can Adaptive Cards work on Microsoft Teams, Slack, or mobile apps?",
         "Yes. Adaptive Cards is an open Microsoft specification (adaptivecards.io). The identical declarative JSON generated by our Domain API can be rendered natively in Microsoft Teams, Webex, iOS, Android, and Flutter without changing backend logic."),
        ("Q3: What if the user double-clicks Execute?",
         "Every card action includes an Idempotency-Key header. The Domain API caches the key with a distributed Redis lease; duplicate submissions return the existing 202 Accepted and tracking requestId without enqueuing a second background job.")
    ]
    for q, a in qa_items:
        p_q = doc.add_paragraph()
        r_q = p_q.add_run(q)
        r_q.bold = True
        r_q.font.color.rgb = RGBColor(0x31, 0x2E, 0x81)
        p_a = doc.add_paragraph()
        r_a = p_a.add_run("Answer: " + a)
        r_a.italic = True
        p_a.paragraph_format.space_after = Pt(8)

    output_path = os.path.abspath("hitl-platform/BROWNBAG-PRESENTATION-SCRIPT.docx")
    doc.save(output_path)
    print(f"SUCCESS: Saved {output_path}")

if __name__ == "__main__":
    main()
