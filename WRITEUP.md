# AgentFlow AI — Autonomous Multi-Agent Orchestration Platform

**Team Submission · Anvil P·03 — Autonomous Multi-Agent Pipelines**

---

## 1. Problem Statement

### The Challenge

Modern knowledge work demands synthesizing information from multiple sources, analyzing it critically, and producing actionable reports — a process that typically requires hours of manual research, cross-referencing, and writing. Existing AI tools handle individual tasks (search, summarize, write) but lack the ability to **autonomously chain these capabilities** into a coherent, end-to-end workflow without human intervention at each step.

### Our Solution

AgentFlow AI is an **autonomous multi-agent orchestration platform** that transforms a single user prompt into a comprehensive research report through a four-agent pipeline. The system operates with zero human intervention after task submission — agents plan, research live web data, self-critique their analysis, and produce a verifiable file artifact, all while the user observes real-time progress through a professional dashboard.

### Why It Matters

- **Eliminates manual research bottlenecks** — A task that takes a human analyst 2-3 hours completes in under 60 seconds
- **Produces verifiable outputs** — Every workflow generates a real `.md` report file on disk, not just a chat response
- **Full observability** — Every agent step, tool call, retry, and timing is tracked and visible in real-time

---

## 2. Agent Architecture

### Pipeline Design

AgentFlow AI employs a **sequential four-agent pipeline** where each agent has a distinct specialization, clear input/output contracts, and specific tools at its disposal:

```
User Task → Planner → Research → Analysis → Report → File Artifact
                │          │           │          │
            Gemini     Web Search   Gemini     File Write
            (JSON)     + Gemini    (Reflect)   + Gemini
```

### Agent Specifications

| Agent | Role | Input | Output | Tools Used |
|-------|------|-------|--------|------------|
| **Planner Agent** | Lead Coordinator | Raw user task | Structured JSON execution plan | `gemini_generate` |
| **Research Agent** | Data Specialist | Execution plan | Synthesized research with citations | `web_search`, `gemini_generate` |
| **Analysis Agent** | Critical Thinker | Research data | Reflected & improved analysis | `gemini_generate`, `self_reflection` |
| **Report Agent** | Technical Writer | Analysis output | Polished report + saved file | `gemini_generate`, `file_write` |

### Deep Reasoning: Planner Agent

The Planner Agent doesn't simply forward the user's task — it performs **structured decomposition**:

1. Parses the task into a JSON execution plan with sub-tasks, search queries, and expected outputs
2. **Self-critiques** the plan: if fewer than 3 sub-tasks are generated, it automatically refines
3. Validates JSON structure across up to 2 self-critique iterations
4. Outputs a machine-readable plan that the Research Agent can directly execute

### Self-Reflection: Analysis Agent

The Analysis Agent implements a **two-pass reasoning loop**:

1. **Pass 1 — Initial Analysis:** Processes research data to identify trends, extract statistics, and surface contradictions
2. **Pass 2 — Quality Reflection:** Evaluates its own output for unsupported claims, gaps, and actionability, then rates quality 1-10
3. Produces an **improved version** incorporating its self-feedback

This reflection pattern ensures output quality exceeds single-pass generation.

---

## 3. Tool Surface

AgentFlow AI implements **three real tool-calling capabilities** — each producing verifiable side-effects:

### 3.1 Web Search Tool (`search_service.py`)

- **Engine:** DuckDuckGo Search (free, no API key required)
- **Behavior:** Research Agent extracts search queries from the Planner's JSON plan and executes up to 6 real web searches
- **Verification:** Search results include live URLs, titles, and snippets from the real web — not training data
- **Fallback:** If plan parsing fails, Gemini extracts search queries from raw plan text

### 3.2 File Write Tool (`tool_service.py`)

- **Behavior:** Report Agent saves the final report as a timestamped Markdown file to `Backend/reports/`
- **Format:** `report_{workflow_id}_{timestamp}.md` with metadata header
- **Verification:** File exists on disk after workflow completion — a real, persistent side-effect
- **Async I/O:** Uses `aiofiles` for non-blocking file operations

### 3.3 Gemini LLM Tool (`gemini_service.py`)

- **Model Fallback Chain:** `gemini-2.0-flash` → `gemini-1.5-flash` → `gemini-1.5-flash-latest`
- **Error Handling:** Detects API key errors vs. model availability errors and routes accordingly
- **Simulated Mode:** When no valid API key is present, generates realistic placeholder responses so the full pipeline remains demonstrable

### Async Execution & Retry

- **Background Tasks:** `asyncio.create_task()` fires the workflow pipeline — the API returns immediately with a `workflow_id`
- **Per-Agent Retry:** Each agent gets up to 2 retries with exponential backoff (`1s, 2s`)
- **State Tracking:** Every step records status (`pending → running → completed/failed`), duration, tools used, retry count, and output
- **Frontend Polling:** React frontend polls `/workflow/status/{id}` every 1.5 seconds for live updates

---

## 4. What Makes This Autonomous in Practice

### Zero Human Intervention

Once the user clicks "Run Workflow," the system operates **fully autonomously**:

1. **No manual query crafting** — The Planner Agent generates search queries from the task
2. **No manual data collection** — The Research Agent performs live web searches and synthesizes results
3. **No manual quality review** — The Analysis Agent self-reflects and improves its own output
4. **No manual report writing** — The Report Agent generates and exports the final document
5. **No manual error handling** — Failed agents automatically retry with backoff

### Verifiable Side-Effects

The platform produces **real, observable artifacts** — not just text responses:

- **Web searches** hit live DuckDuckGo endpoints (verifiable via network logs)
- **Report files** are written to `Backend/reports/` (verifiable on disk)
- **Tool usage** is tracked per-step and visible in the Traces dashboard

### Production-Grade Observability

The React dashboard provides complete workflow visibility:

- **Real-time progress** — Percentage bar and current-agent indicator update live
- **Event Timeline** — Every agent start, completion, retry, and failure is logged as a trace event with timing
- **System Logs** — Console-style log stream with level filtering (INFO/DEBUG/WARN/ERROR)
- **Workflow History** — All past workflows persist across browser sessions via localStorage

### Webhook-Driven Ingress

The `POST /webhook/trigger` endpoint allows external systems to initiate workflows programmatically, demonstrating that the platform can operate as part of a larger automated infrastructure — not just through the UI.

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 + Vite + Tailwind CSS | Real-time dashboard with polling |
| Backend | FastAPI (Python) | Async REST API with background tasks |
| LLM | Google Gemini (1.5/2.0 Flash) | Agent reasoning and generation |
| Search | DuckDuckGo Search | Live web data retrieval |
| File I/O | aiofiles | Async report export |
| State | In-memory dict + localStorage | Workflow state tracking |

---

*AgentFlow AI demonstrates that autonomous multi-agent pipelines can deliver real value — turning a single prompt into a researched, analyzed, and exported report with zero human intervention, full observability, and production-grade error handling.*
