# ProjectForge AI (MERN + Local Ollama `llama3.2:3b`)

ProjectForge AI is an enterprise-ready, full-stack AI-assisted software generation platform. Built on the MERN stack (MongoDB, Express, React, Node.js) and integrated with local LLMs via **Ollama (`llama3.2:3b`)**, ProjectForge AI turns requirements, uploaded PDFs, or software architecture diagrams into full project blueprints, database schemas, code structures, and interactive SVG flowcharts in real time.

---

## 🌟 Key Features

- **Local & Private AI**: Fully integrated with locally hosted Ollama (`llama3.2:3b`), ensuring complete data privacy and zero API costs.
- **Real-Time Streaming**: Server-Sent Events (SSE) stream AI generation token-by-token directly to the UI.
- **Multimodal Document & Image Analysis**: Extract and process PDF specs (`pdf-parse`) and architectural diagrams/images (`tesseract.js`) for contextual AI generation.
- **Interactive SVG Architecture Diagrams**: Dynamic rendering of architecture specifications using `mermaid.js`.
- **JWT Auth & Persistence**: Secure registration/login with `bcryptjs` and complete project/chat session persistence in MongoDB.
- **Containerization & Deployment**: Dockerized frontend and backend services orchestrated with `docker-compose`.

---

## 🛠️ Tech Stack & Architecture

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Modern Glassmorphic CSS Design System with dark mode primitives
- **Icons & Diagrams**: `lucide-react`, `mermaid` SVG diagram generator
- **Formatting**: `react-markdown`, `rehype-highlight` (syntax highlighting)

### Backend
- **Runtime & Server**: Node.js & Express.js
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JSON Web Tokens (JWT) & `bcryptjs`
- **File Processing**: `multer`, `pdf-parse`, `tesseract.js`
- **AI Integration**: Custom HTTP streaming client to local Ollama REST API

---

## 📖 Step-by-Step Guide: Setup, Execution & Pushing to GitHub

Follow these detailed steps to set up, run, and maintain the ProjectForge AI repository.

### Step 1: Prerequisites Installation
Before getting started, make sure you have the following installed on your machine:
1. **Node.js** (v18.x or later) & **npm**
2. **MongoDB** (Running locally on port 27017 or MongoDB Atlas connection URL)
3. **Ollama** installed on your OS:
   - Download from [ollama.ai](https://ollama.ai/)
   - Pull the model:
     ```bash
     ollama pull llama3.2:3b
     ```
   - Start the Ollama server:
     ```bash
     ollama serve
     ```

---

### Step 2: Backend Configuration & Execution
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Environment Configuration:
   Create a `.env` file inside `/backend` (refer to `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/aiprojectgen
   JWT_SECRET=supersecret_jwt_key_aiprojectgen_2026
   OLLAMA_BASE_URL=http://127.0.0.1:11434
   DEFAULT_MODEL=llama3.2:3b
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:5000`.*

---

### Step 3: Frontend Configuration & Execution
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite frontend server:
   ```bash
   npm run dev
   ```
   *The client app will launch at `http://localhost:3000`.*

---

### Step 4: Docker Compose Setup (Optional / Recommended)
To run the entire ecosystem (MongoDB, Node Backend, and React Frontend) inside Docker containers:

1. Ensure Docker Desktop is running.
2. From the root directory, run:
   ```bash
   docker-compose up --build
   ```
3. Access the frontend on `http://localhost:3000` and backend on `http://localhost:5000`.

---

### Step 5: Git Version Control & Pushing to GitHub
To push local developments to the remote repository (`https://github.com/SparshRoy02/ProjectForge-AI.git`), follow these exact terminal commands:

1. **Initialize Git Repository** (if not initialized):
   ```bash
   git init
   ```
2. **Add Remote Origin**:
   ```bash
   git remote add origin https://github.com/SparshRoy02/ProjectForge-AI.git
   ```
3. **Stage Changes**:
   ```bash
   git add .
   ```
4. **Commit Changes**:
   ```bash
   git commit -m "Update detailed documentation and step-by-step guides"
   ```
5. **Push to GitHub**:
   ```bash
   git push -u origin main
   ```
   *(Use `--force` if overwriting an existing initialized remote repository main branch).*

---

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT |
| `GET` | `/api/ai/health` | Check local Ollama model connection status |
| `POST` | `/api/ai/chat/stream` | Stream AI chat response tokens via SSE |
| `POST` | `/api/ai/analyze-file` | Extract and analyze text/diagrams from PDFs/Images |
| `POST` | `/api/ai/generate-project` | Generate software specifications & Mermaid flowcharts |
| `GET` | `/api/data/projects` | Fetch all saved user projects |
| `GET` | `/api/data/chats` | Fetch user chat history |

---

## 💡 Conclusion & Technical Impact

**ProjectForge AI** demonstrates how modern web applications can seamlessly bridge the gap between local AI capabilities and user-centric web platforms. By integrating local LLMs (`llama3.2:3b` via Ollama) into a robust MERN stack, the application offers:

1. **Data Sovereignty & Privacy**: Sensitive architectural blueprints and project specifications remain completely local without reaching external API endpoints.
2. **Zero-Latency Cost-Effective Engineering**: Real-time token streaming eliminates expensive SaaS API consumption fees while delivering an interactive user experience.
3. **End-to-End Automation**: From high-level prompt or file upload to interactive SVG architectural visualization, ProjectForge AI accelerates the developer bootstrapping workflow by up to 10x.

This project serves as a comprehensive, production-ready blueprint for developer tooling, local AI integration, and modular full-stack web engineering.
