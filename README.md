# 🚀 ProjectForge AI — Complete Architecture & Execution Blueprint

[![Repository](https://img.shields.io/badge/GitHub-ProjectForge--AI-blue?logo=github)](https://github.com/SparshRoy02/ProjectForge-AI.git)
[![Stack](https://img.shields.io/badge/Stack-MERN%20+%20Ollama-emerald)]()
[![Model](https://img.shields.io/badge/LLM-llama3.2:3b-purple)]()
[![License](https://img.shields.io/badge/License-MIT-green.svg)]()

> **Enterprise-Ready, Full-Stack AI Software Generation Platform Powered by Local LLMs (`llama3.2:3b`) & the MERN Stack.**

ProjectForge AI automates end-to-end software blueprinting. It takes software requirements, design documents, uploaded PDF specs, and architecture diagrams and converts them into production-ready project plans, database schemas, code scaffolds, and interactive SVG Mermaid flowcharts in real time with complete data sovereignty and zero SaaS API charges.

---

## 📑 Table of Contents

- [🌟 System Highlights & Key Features](#-system-highlights--key-features)
- [🏗️ Architectural Overview & Pipeline](#️-architectural-overview--pipeline)
- [🛠️ Tech Stack Breakdown](#️-tech-stack-breakdown)
- [📂 Project Directory Structure](#-project-directory-structure)
- [📋 Prerequisites & Local Setup](#-prerequisites--local-setup)
- [⚡ Step-by-Step Execution Guide](#-step-by-step-execution-guide)
  - [Phase 1: Ollama Model Deployment](#phase-1-ollama-model-deployment)
  - [Phase 2: Database Initialization](#phase-2-database-initialization)
  - [Phase 3: Backend Server Configuration & Launch](#phase-3-backend-server-configuration--launch)
  - [Phase 4: Frontend Client Setup & Launch](#phase-4-frontend-client-setup--launch)
  - [Phase 5: Automated Docker Compose Deployment](#phase-5-automated-docker-compose-deployment)
- [🧭 End-to-End User Journey & Workflow](#-end-to-end-user-journey--workflow)
- [📡 API Documentation & Endpoints](#-api-documentation--endpoints)
- [🔒 Security, Data Privacy & Configuration](#-security-data-privacy--configuration)
- [🐙 Git Workflow & Repository Management](#-git-workflow--repository-management)
- [💡 Conclusion & Strategic Impact](#-conclusion--strategic-impact)

---

## 🌟 System Highlights & Key Features

- 🔒 **100% Data Sovereignty & Zero API Costs**: Powered completely by locally hosted Ollama (`llama3.2:3b`). Confidential codebase blueprints, internal schemas, and documents never leave your infrastructure.
- ⚡ **Real-Time Token Streaming (SSE)**: Express captures chunked HTTP streams from the LLM and forwards them to the browser via Server-Sent Events (`text/event-stream`), delivering instant typing effects without buffer lag.
- 📄 **Multimodal Spec & Document Parsing**:
  - **PDF Analysis**: Parses requirement PDFs into structured text using `pdf-parse`.
  - **Vision/Image Analysis**: Reads system designs, wireframes, and whiteboard sketches via Base64/OCR pipelines.
- 📊 **Interactive SVG Architecture Diagrams**: Automatically parses generated Mermaid diagrams and dynamically renders interactive zoomable flowcharts and system diagrams in the browser.
- 🛡️ **Secure JWT Authentication**: User registration and login protected by `bcryptjs` hashing (salt rounds: 10) and signed JWT tokens with bearer-token middleware protection.
- 💾 **Full Session & Project Persistence**: Preserves conversation history, generated project scaffolds, system models, and user preferences in MongoDB.
- 🐳 **Full Docker Orchestration**: Multi-container setup with healthchecks, environment mapping, and volume persistence via `docker-compose`.

---

## 🏗️ Architectural Overview & Pipeline

```mermaid
graph TD
    User([User / Browser]) <-->|HTTP / React UI :3000| Frontend[React 18 + Vite Frontend]
    Frontend <-->|REST API & SSE Streams :5000| Backend[Express.js Node Backend]
    
    subgraph Storage & Local AI Layer
        Backend <-->|Auth & Blueprints :27017| MongoDB[(MongoDB Database)]
        Backend <-->|Multimodal Buffer Parsing| Parser[PDF & Image Ingestion]
        Backend <-->|Chunked Token Streams :11434| Ollama[Ollama Local Engine\nllama3.2:3b]
    end
```

### Data Flow Execution Lifecycle:
1. **User Authentication**: Client requests JWT token via `/api/auth/login`. Token is stored in `localStorage` and attached as `Bearer <token>` on all subsequent API requests.
2. **Contextual Ingestion**: Uploaded PDFs or images are parsed into plain text / Base64 buffers on the backend and enriched with prompt engineering templates.
3. **Inference & Streaming**: The prompt payload is dispatched to Ollama's `/api/chat` or `/api/generate` endpoint. Node.js pipes the stream chunks directly to the frontend using Server-Sent Events (SSE).
4. **Dynamic Client Rendering**: The React frontend streams Markdown text, highlights code blocks using syntax highlighters, and renders `mermaid` blocks as interactive SVG graphics.

---

## 🛠️ Tech Stack Breakdown

### Frontend
- **Framework**: React 18 with Vite (Ultra-fast HMR)
- **Routing**: React Router DOM v6
- **UI & Styling**: Glassmorphic CSS design system with custom dark mode variables
- **Diagrams**: Mermaid.js (dynamic SVG flowcharts & entity relationship diagrams)
- **Syntax & Markdown**: `react-markdown`, `remark-gfm`, `prismjs`
- **Icons**: Lucide React

### Backend
- **Engine**: Node.js & Express.js (ES Modules)
- **Database Layer**: MongoDB + Mongoose ODM
- **Security & Tokens**: `jsonwebtoken` (JWT), `bcryptjs`, CORS middleware
- **File Uploads & Parsing**: `multer`, `pdf-parse`
- **AI Streaming**: Native HTTP streaming client interfacing with Ollama REST API

---

## 📂 Project Directory Structure

```plaintext
ProjectForge-AI/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection & environment loader
│   │   ├── controllers/     # Auth, AI streaming & project controllers
│   │   ├── middleware/      # JWT auth verification & upload handlers
│   │   ├── models/          # User, Project, and Chat Mongoose schemas
│   │   ├── routes/          # Express route definitions (/auth, /ai, /data)
│   │   ├── services/        # Ollama API client & document parsing services
│   │   └── server.js        # Express server entry point
│   ├── uploads/             # Temporary storage for uploaded documents
│   ├── .env.example         # Environment template for backend
│   ├── Dockerfile           # Backend container definition
│   └── package.json         # Backend dependencies & scripts
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, DiagramRenderer, MarkdownViewer, etc.
│   │   ├── context/         # AuthContext & Session management
│   │   ├── pages/           # Landing, Login, Register, Dashboard, ChatPage
│   │   ├── services/        # Axios API client & SSE stream readers
│   │   ├── styles/          # Modern Glassmorphic CSS stylesheets
│   │   ├── App.jsx          # Main application router
│   │   └── main.jsx         # React DOM root mounting
│   ├── index.html           # Single-page application root HTML
│   ├── Dockerfile           # Frontend Nginx/Vite container configuration
│   ├── vite.config.js       # Vite bundler & reverse-proxy configuration
│   └── package.json         # Frontend dependencies & scripts
│
├── ARCHITECTURE.md          # Technical architecture & design documentation
├── docker-compose.yml       # Multi-service container orchestration
├── .gitignore               # Ignored files, dependencies, and environment files
└── README.md                # Project documentation & execution guide
```

---

## 📋 Prerequisites & Local Setup

Before executing the project, ensure your workstation satisfies the following requirements:

| Tool / Runtime | Minimum Version | Purpose |
|---|---|---|
| **Node.js** | `>= 18.x` | JavaScript runtime for frontend & backend |
| **npm** | `>= 9.x` | Package manager |
| **MongoDB** | `>= 6.0` | Local database server (or MongoDB Atlas cluster) |
| **Ollama** | Latest | Local LLM inference server |
| **Docker & Compose** | Latest (Optional) | Multi-container automated orchestration |

---

## ⚡ Step-by-Step Execution Guide

### Phase 1: Ollama Model Deployment

1. **Install Ollama**:
   - Download and install the CLI from [ollama.com](https://ollama.com).
2. **Download & Cache the LLM**:
   ```bash
   ollama pull llama3.2:3b
   ```
3. **Start the Ollama Daemon**:
   ```bash
   ollama serve
   ```
   > [!NOTE]
   > By default, Ollama serves inference on `http://127.0.0.1:11434`. Verify it is responding by visiting `http://localhost:11434/` in your browser.

---

### Phase 2: Database Initialization

1. **Local MongoDB**:
   Start your local MongoDB service:
   ```bash
   # Windows (via Services or MongoDB CLI)
   net start MongoDB
   
   # Linux / macOS (systemd / brew)
   sudo systemctl start mongod
   # or
   brew services start mongodb-community
   ```
2. **Or MongoDB Atlas**:
   Have your remote cluster connection string ready (e.g., `mongodb+srv://<user>:<password>@cluster.mongodb.net/aiprojectgen`).

---

### Phase 3: Backend Server Configuration & Launch

1. **Navigate to backend folder**:
   ```bash
   cd backend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in `/backend`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/aiprojectgen
   JWT_SECRET=supersecret_jwt_key_aiprojectgen_2026
   OLLAMA_BASE_URL=http://127.0.0.1:11434
   DEFAULT_MODEL=llama3.2:3b
   ```
4. **Launch the Backend**:
   - For development (with live reload):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```
   *The backend will initialize and listen on `http://localhost:5000`.*

---

### Phase 4: Frontend Client Setup & Launch

1. **Open a new terminal and navigate to frontend**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Launch the Vite Development Server**:
   ```bash
   npm run dev
   ```
4. **Access the Application**:
   Open your browser and navigate to `http://localhost:3000` (or the port specified by Vite).

---

### Phase 5: Automated Docker Compose Deployment

To build and run all services in unified Docker containers:

1. **Ensure Ollama is accessible to Docker**:
   Make sure Ollama is running on your host machine.
2. **Run Docker Compose**:
   ```bash
   docker-compose up --build
   ```
3. **Containers Launched**:
   - `aiprojectgen_db`: MongoDB database running on port `27017`
   - `aiprojectgen_backend`: Express API running on port `5000`
   - `aiprojectgen_frontend`: React client mapped to port `3000`

---

## 🧭 End-to-End User Journey & Workflow

```plaintext
1. Register/Login ➔ 2. Create Workspace ➔ 3. Input Spec/Upload File ➔ 4. Live Stream Blueprint ➔ 5. Render SVG Architecture ➔ 6. Export/Save Project
```

1. **Registration & Auth**: Users register an account and obtain a persistent JWT token.
2. **Interactive AI Workspace**: Enter prompts (e.g., *"Build an automated microservices ride-sharing backend in Go and Kafka"*).
3. **Document Augmentation**: Upload architecture sketches or product requirement PDFs.
4. **Streamed Generation**: Watch the AI stream architectural decisions, tech stack selections, folder structures, and API specs token-by-token.
5. **Visual Architecture Diagram**: The embedded Mermaid compiler parses output diagrams into clickable, zoomable SVG architecture maps.
6. **Project History**: All generated project artifacts and chats are saved to MongoDB for future reference and export.

---

## 📡 API Documentation & Endpoints

| HTTP Method | Route | Auth Required | Description |
|---|---|:---:|---|
| `POST` | `/api/auth/register` | ❌ No | Creates user account with hashed password |
| `POST` | `/api/auth/login` | ❌ No | Validates credentials and returns JWT token |
| `GET` | `/api/ai/health` | ❌ No | Verifies Ollama connectivity and model availability |
| `POST` | `/api/ai/chat/stream` | ✅ Yes | Initiates SSE token streaming chat response |
| `POST` | `/api/ai/analyze-file` | ✅ Yes | Uploads and extracts text/diagram data from documents |
| `POST` | `/api/ai/generate-project` | ✅ Yes | Generates structured project blueprint & Mermaid diagram |
| `GET` | `/api/data/projects` | ✅ Yes | Retrieves user's saved project blueprints |
| `POST` | `/api/data/projects` | ✅ Yes | Saves a new generated blueprint |
| `GET` | `/api/data/chats` | ✅ Yes | Fetches user chat conversation history |

---

## 🔒 Security, Data Privacy & Configuration

- **Zero Cloud Leakage**: Prompts, codebase architectures, and document contents are strictly processed on local hardware through Ollama.
- **Password Protection**: Passwords are never stored in plaintext; they are salted and hashed using `bcryptjs`.
- **Protected Endpoints**: Sensitive API endpoints enforce JWT authorization tokens via express middleware.
- **Environment Separation**: API keys, database connection strings, and ports are isolated in `.env` files and excluded via `.gitignore`.

---

## 🐙 Git Workflow & Repository Management

To commit and push updates to the remote repository (`https://github.com/SparshRoy02/ProjectForge-AI.git`):

```bash
# 1. Check workspace status
git status

# 2. Stage updated files
git add .

# 3. Commit changes with a descriptive message
git commit -m "docs: expand detailed step-by-step execution guide and project conclusion in README"

# 4. Push changes to the main branch
git push origin main
```

---

## 💡 Conclusion & Strategic Impact

**ProjectForge AI** bridges the gap between state-of-the-art local Large Language Models and full-stack software development workflows. By pairing **Ollama (`llama3.2:3b`)** with a robust **MERN stack**, this platform solves critical modern software engineering challenges:

1. **Complete Data Sovereignty**: Ensures proprietary ideas, enterprise architectures, and confidential PDF specifications remain strictly inside the local environment.
2. **Elimination of SaaS Cost Barriers**: Removes recurring API token costs, enabling unlimited iterations, prototyping, and blueprint generation for individual developers and teams alike.
3. **Developer Velocity Acceleration**: Compresses the initial software design phase—from system architecture and database design to API scaffolding and interactive flowcharts—from days down to seconds.

ProjectForge AI serves as a powerful, extensible, and production-grade template for building privacy-focused, AI-native applications.

---

### 👨‍💻 Author & Contributions
Developed with ❤️ by [Sparsh Roy](https://github.com/SparshRoy02). Contributions, issues, and feature requests are welcome!
