# 🎬 AgentFlow AI — 5-Minute Demo Video Script

Use a screen recorder (OBS, Loom, or Windows Game Bar `Win+G`).
Record at 1080p. Show browser + terminal side by side when possible.

---

## PART 1: Intro (0:00 – 0:30)

**[Show: README.md in browser or VS Code]**

> "This is AgentFlow AI — an autonomous multi-agent orchestration platform.
> It takes a single user prompt, decomposes it into a structured plan,
> performs real web searches, runs deep analysis with self-reflection,
> and produces a file-exported report — all without human intervention.
> Let me show you the full end-to-end workflow."

---

## PART 2: Start Backend (0:30 – 1:00)

**[Show: Terminal]**

```bash
cd Backend
python -m uvicorn main:app --reload
```

> "Here's our FastAPI backend starting up. You can see it connects to the
> Gemini API. Let me quickly show the Swagger docs."

**[Show: Browser → http://127.0.0.1:8000/docs]**

> "We have 5 endpoints — start workflow, poll status, history, health check,
> and a webhook trigger for external event ingress."

---

## PART 3: Login Flow (1:00 – 1:30)

**[Show: Browser → http://localhost:5173]**

> "The app opens with our login page. We support email/password login
> with role-based access — Creator gets full access, User gets read-only.
> I'll use the judge credentials."

**[Type: anvil_judge@example.com / anvil2026 → Click "Enter Dashboard"]**

> "After login, we're redirected to the dashboard. You can see the sidebar
> with Dashboard, Agents, Workflows, Traces, and Settings."

---

## PART 4: Run a Workflow (1:30 – 2:30)

**[Show: Dashboard page]**

> "Let me submit a real task. I'll type: 'Analyze the latest trends in
> AI startups and their funding patterns in 2025.'"

**[Type the task → Click "Run Workflow"]**

> "Notice — the API returns immediately. The workflow is now executing
> in the background. You can see the progress bar updating in real-time.
> Let me switch to the Traces page to watch the agents work."

**[Click "Traces" in sidebar]**

> "Here's the real-time execution view. On the left, the Event Timeline
> shows each agent as it starts, executes, and completes. On the right,
> the System Logs show detailed console output."

**[Wait and narrate as events appear]**

> "The Planner Agent just completed — it generated a structured JSON plan
> with search queries. Now the Research Agent is running — it's performing
> REAL DuckDuckGo web searches. These are live web results, not training data."

> "The Analysis Agent is next — it runs a two-pass process: initial analysis,
> then self-reflection where it critiques and improves its own work."

> "Finally, the Report Agent generates the final report AND saves it
> to disk as a Markdown file — that's a real, verifiable side-effect."

---

## PART 5: Show Results (2:30 – 3:30)

**[Click "Dashboard" in sidebar]**

> "Back on the dashboard, you can see the AI Generated Report with the
> full output. The metrics show 1 task completed, 4 API requests."

**[Click "Workflows" in sidebar]**

> "The Workflows page shows the history — status, progress, and
> configuration for each run. This persists across page reloads
> via localStorage."

**[Switch to Terminal / File Explorer → Show Backend/reports/ folder]**

> "And here's the verifiable side-effect — the Report Agent created
> this Markdown file on disk with the full report content.
> This is a REAL file write, not just a UI display."

---

## PART 6: Architecture Highlights (3:30 – 4:15)

**[Show: Agents page in browser]**

> "We have 4 specialized agents — each with distinct roles, tools, and
> clear handoff contracts. You can search, filter, and even deploy
> custom agents through the UI."

**[Show: Settings page → API Keys tab]**

> "The Settings page lets you configure the Gemini API key, choose
> the default model, and manage LLM providers."

**[Show: Settings page → Webhook panel or navigate to it]**

> "We also have a real webhook endpoint. External systems can trigger
> workflows by POSTing to /webhook/trigger. Here's the curl command
> you can copy and run."

---

## PART 7: Retry & Error Handling (4:15 – 4:45)

**[Show: VS Code → workflow_service.py → run_agent_with_retry function]**

> "Every agent has built-in retry logic — up to 2 retries with
> exponential backoff. If an agent fails, it retries automatically.
> The status transitions from 'running' to 'retrying' to either
> 'completed' or 'failed' — all tracked in real-time."

> "The Gemini service also has a model fallback chain — if one model
> isn't available, it automatically tries the next one."

---

## PART 8: Wrap Up (4:45 – 5:00)

**[Show: Dashboard with completed workflow]**

> "To summarize — AgentFlow AI demonstrates a fully autonomous
> multi-agent pipeline with:
> - Real web search tool calling
> - File write side-effects
> - Deep reasoning with self-reflection
> - Async execution with retry logic
> - Full real-time observability
> - And webhook-driven external ingress.
>
> All of this happens with ZERO human intervention after clicking
> 'Run Workflow.' Thank you."

---

## 🎯 Pro Tips for Recording

1. **Clear localStorage first** — Open DevTools → Application → Clear storage
   (so the demo starts fresh with no old workflows)
2. **Have the backend running BEFORE you start recording**
3. **Use a clean browser window** (no other tabs)
4. **Speak clearly and don't rush** — 5 minutes is plenty of time
5. **If using simulated mode** (no API key), that's fine — mention it:
   "The pipeline works identically with real Gemini responses"
6. **Show the terminal output** briefly when agents complete — it logs
   tool calls and timing
