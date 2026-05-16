<div align="center">

# ⚡ AgentFlow AI

### Autonomous Multi-Agent AI Orchestration Platform

**A production-grade SaaS dashboard that orchestrates real autonomous AI agents with live web search, tool calling, and async execution — powered by Google Gemini.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini-1.5_Flash-4285F4?style=flat-square&logo=google)](https://deepmind.google/technologies/gemini/)

</div>

---

## 🚀 What Is AgentFlow AI?

AgentFlow AI is an **autonomous multi-agent orchestration platform** that takes a user task, decomposes it into a structured plan, performs **real web searches**, runs deep analysis with **self-reflection**, and produces a professional report — **all without human intervention**.

```
User Task → POST /workflow/start → Returns Immediately
                    │
                    ▼ (Background async execution)
            ┌──────────────┐
            │  Planner Agent │ → Structured JSON plan
            └──────┬───────┘
                   ▼
            ┌──────────────┐
            │ Research Agent │ → DuckDuckGo web search → Gemini synthesis
            └──────┬───────┘
                   ▼
            ┌──────────────┐
            │ Analysis Agent │ → Deep analysis → Self-reflection loop
            └──────┬───────┘
                   ▼
            ┌──────────────┐
            │  Report Agent  │ → Final report → File export (side-effect)
            └──────────────┘
                   ▼
         Frontend polls /workflow/status/{id}
         Live traces, logs, progress in real-time
```

---

## ✨ Key Capabilities

| Capability | Implementation |
|---|---|
| 🤖 **Multi-Agent** | 4 specialized agents with clear role separation and handoff |
| 🧠 **Deep Reasoning** | Planner outputs structured JSON plans; Analysis Agent self-reflects and improves |
| 🔍 **Web Search** | Research Agent performs REAL DuckDuckGo searches — live web data, not training data |
| 🛠️ **Tool Calling** | Agents invoke web search, file write, and Gemini — tracked per step |
| ⏱️ **Async / Long-Running** | Workflow runs in background; frontend polls for real-time updates |
| 🔄 **Retry Logic** | Per-agent retry with exponential backoff (2 retries per step) |
| 🪝 **Webhooks** | Real `POST /webhook/trigger` endpoint for external event ingress |
| 📄 **Side-Effects** | Report Agent saves `.md` files to disk — verifiable artifacts |
| 📊 **Live Observability** | Real-time traces, console logs, progress percentage, tool usage |
| 🔐 **Authentication** | Email/password + Google + GitHub (Firebase-ready, demo mode default) |
| 💾 **Persistence** | Workflow history saved to localStorage across sessions |

---

## 🧱 Tech Stack

### Frontend
| Tech | Purpose |
|---|---|
| React 18 + Vite | UI framework and dev server |
| Tailwind CSS | Custom dark theme with glassmorphism |
| React Router v6 | Protected routing |
| Axios | API communication with polling |
| Lucide React | SVG icon library |
| Firebase Auth SDK | Authentication (pluggable) |

### Backend
| Tech | Purpose |
|---|---|
| FastAPI | Async REST API with background tasks |
| Google Generative AI | Gemini 1.5 Flash LLM |
| DuckDuckGo Search | Free real-time web search (no API key needed) |
| httpx | HTTP client for external tool calls |
| aiofiles | Async file I/O for report export |
| Pydantic | Data validation and state models |

---

## 📁 Project Structure

```
AgentFlow-ai/
├── frontend/                   # React + Vite application
│   ├── src/
│   │   ├── auth/               # Login, Signup, ForgotPassword, AccountSettings
│   │   ├── components/         # Sidebar, TopBar, AgentCard, WebhookPanel…
│   │   ├── context/            # AuthContext, WorkflowContext (polling)
│   │   ├── pages/              # Dashboard, Agents, Workflows, Traces, Settings
│   │   └── services/           # api.js — Axios layer with polling
│   ├── package.json
│   └── vite.config.js
│
├── Backend/                    # FastAPI application
│   ├── agents/
│   │   ├── planner_agent.py    # Structured JSON planning
│   │   ├── research_agent.py   # Web search + Gemini synthesis
│   │   ├── analysis_agent.py   # Deep analysis + reflection
│   │   └── report_agent.py     # Report generation + file export
│   ├── services/
│   │   ├── gemini_service.py   # Gemini API wrapper
│   │   ├── search_service.py   # DuckDuckGo web search tool
│   │   ├── tool_service.py     # File write tool (side-effects)
│   │   └── workflow_service.py # Async orchestrator + retry + state
│   ├── models/
│   │   └── workflow_model.py   # Pydantic state models
│   ├── routes/
│   │   └── workflow_routes.py  # /start, /status, /history, /webhook
│   ├── reports/                # Generated report files (side-effects)
│   ├── main.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- **Node.js 18+**
- **Python 3.10+**
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/agentflow-ai.git
cd agentflow-ai
```

### 2. Setup the Backend

```bash
cd Backend
python -m venv venv

# Activate virtual environment
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt

# Configure API key
cp .env.example .env
# Edit .env → GEMINI_API_KEY=your_key_here

# Start the server
python -m uvicorn main:app --reload
# → http://127.0.0.1:8000
# → http://127.0.0.1:8000/docs (Swagger UI)
```

### 3. Setup the Frontend

```bash
cd frontend
npm install
cp .env.example .env

npm run dev
# → http://localhost:5173
```

---

## 🧪 Judging Credentials

To test the full autonomous pipeline without creating an account:

| Field | Value |
|---|---|
| **Role** | Creator (full access) |
| **Email** | `anvil_judge@example.com` |
| **Password** | `anvil2026` |

> Alternatively, any email/password combination works in demo mode.
> Social login (Google/GitHub) grants Creator access automatically.

### User Roles

| Role | Access |
|---|---|
| **Creator** | Configure agents, manage API keys, deploy workflows, full Settings access |
| **User** | Run workflows, view traces, read reports |

---

## 🎬 Demo Workflow

1. Open `http://localhost:5173` and log in (use judge credentials or any email/password)
2. Select **Creator** role on the login page
3. Type a task: *"Analyze the latest trends in AI startups and their funding patterns"*
4. Click **Run Workflow** — the POST returns immediately
5. Watch the **Traces** page as agents execute in real-time:
   - Planner outputs a JSON plan with self-critique
   - Research Agent performs live DuckDuckGo searches
   - Analysis Agent runs deep analysis + self-reflection
   - Report Agent generates report + saves to `Backend/reports/`
6. Final report appears on the dashboard
7. Workflow history persists across page reloads

---

## 🌐 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `POST` | `/workflow/start` | Start async workflow (returns immediately) |
| `GET` | `/workflow/status/{id}` | Poll real-time workflow state |
| `GET` | `/workflow/history` | List all workflows |
| `POST` | `/webhook/trigger` | External webhook ingress |

### Example: Start a workflow

```bash
curl -X POST http://127.0.0.1:8000/workflow/start \
  -H "Content-Type: application/json" \
  -d '{"task": "Analyze recent AI trends"}'
```

Response:
```json
{
  "status": "accepted",
  "workflow_id": "wf-a1b2c3d4",
  "message": "Workflow started. Poll /workflow/status/{id} for updates."
}
```

### Example: Trigger via webhook

```bash
curl -X POST http://127.0.0.1:8000/webhook/trigger \
  -H "Content-Type: application/json" \
  -d '{"task": "Research quantum computing breakthroughs"}'
```

---

## 📜 License

MIT © 2025 AgentFlow AI
