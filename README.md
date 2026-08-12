# AI Project Generator (MERN + Ollama llama3.2:3b)

A full-stack MERN application for generating software project blueprints, architecture specs, code structure, database models, and interactive SVG diagrams using **local Ollama (`llama3.2:3b`)**.

---

## Key Features

- **Separate Frontend & Backend Architecture**: Modularity across client (`React + Vite`) and API server (`Express + Node.js`).
- **User Authentication**: Secure JWT-based Register & Login system with encrypted passwords (`bcryptjs`).
- **Local AI Integration**: Powered by locally hostable Ollama running `llama3.2:3b`.
- **Real-time SSE Streaming**: Token-by-token streaming responses directly to the user interface.
- **Multi-modal Document & Image Analysis**: Upload PDF spec documents or architectural diagrams (`PNG/JPG`) for instant AI extraction.
- **Markdown & Mermaid Support**: Dynamic code highlighting and SVG architecture diagram rendering (`mermaid`).
- **Persistence Database**: MongoDB models for Users, Projects, and Chat sessions.
- **Docker Support**: Containerized configuration with `Dockerfile`s and `docker-compose.yml`.

---

## Directory Structure

```
AI PROJECT GENERATOR/
├── backend/
│   ├── src/
│   │   ├── config/          # DB & Server configuration
│   │   ├── controllers/     # Auth, AI, Data logic handlers
│   │   ├── middleware/      # JWT Auth & Multer Upload handling
│   │   ├── models/          # Mongoose Schemas (User, Project, Chat)
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Ollama SSE client & PDF/Image parsers
│   │   └── server.js        # Main Express server entrypoint
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components (Chat, FileUploader, Diagrams, Markdown)
│   │   ├── context/         # AuthContext state provider
│   │   ├── pages/           # Dashboard, ProjectGenerator, Chat, Auth pages
│   │   ├── App.jsx          # Route tree
│   │   └── index.css        # Glassmorphism Design Token system
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
├── ARCHITECTURE.md          # Architecture details & Mermaid flowcharts
├── docker-compose.yml       # Full stack container configuration
└── README.md
```

---

## Quick Start & Installation

### Prerequisites
1. **Node.js** (v18+)
2. **MongoDB** (Local or MongoDB Atlas)
3. **Ollama** installed and running (`ollama serve` and `ollama pull llama3.2:3b`)

---

### Step 1: Backend Setup
```bash
cd backend
npm install
npm run dev
```
*Backend runs on `http://localhost:5000`*

---

### Step 2: Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:3000`*

---

## Running with Docker Compose

You can launch the complete ecosystem (MongoDB, Backend, Frontend) with a single command:

```bash
docker-compose up --build
```

---

## Environment Variables Configuration

### Backend (`/backend/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aiprojectgen
JWT_SECRET=supersecret_jwt_key_aiprojectgen_2026
OLLAMA_BASE_URL=http://127.0.0.1:11434
DEFAULT_MODEL=llama3.2:3b
```

---

## API Endpoints Summary

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register new user account |
| `POST` | `/api/auth/login` | Authenticate user & issue JWT |
| `GET` | `/api/ai/health` | Check local Ollama health status |
| `POST` | `/api/ai/chat/stream` | Stream AI response tokens via SSE |
| `POST` | `/api/ai/analyze-file` | Extract PDF/Image contents for AI query |
| `POST` | `/api/ai/generate-project` | Generate full project blueprint & code |
| `GET` | `/api/data/projects` | Fetch saved user projects |
| `GET` | `/api/data/chats` | Fetch user chat history |
