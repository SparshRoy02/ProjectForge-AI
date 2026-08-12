# System Architecture & Technical Specification

## System Overview

```mermaid
graph TD
    Client[React + Vite Frontend\n:3000] -->|HTTP / SSE Stream| Express[Express Node.js Backend\n:5000]
    Express -->|Auth & Persistence| Mongo[(MongoDB Database\n:27017)]
    Express -->|Multimodal Extraction| Parse[PDF & Image Parser]
    Express -->|HTTP SSE Stream| Ollama[Ollama Local Engine\nllama3.2:3b\n:11434]
    
    subgraph Frontend Components
        UI[Glassmorphism UI]
        Chat[Streamed Chat Interface]
        Diagram[Mermaid Diagram Renderer]
        FileUp[PDF & Image Uploader]
    end

    subgraph Backend Microservices
        Auth[JWT Middleware]
        OllamaSvc[Ollama Stream Service]
        FileSvc[PDF & Base64 Encoder]
        Controllers[Data Controllers]
    end

    Client --- UI
    UI --- Chat
    UI --- Diagram
    UI --- FileUp

    Express --- Auth
    Express --- OllamaSvc
    Express --- FileSvc
    Express --- Controllers
```

## Data Flow & Processing Pipeline

1. **User Authentication**: Client authenticates using JWT Tokens issuing secure sessions stored in local storage and passed via authorization headers.
2. **Real-time SSE Streaming**: Express captures streaming HTTP response streams directly from Ollama (`/api/chat`) and forwards them using Server-Sent Events (`text/event-stream`).
3. **Multi-Format Document Parsing**:
   - **PDF**: Content parsed into plain text via `pdf-parse` and passed in user context.
   - **Images**: Encoded into Base64 buffers and supplied to Ollama's vision capabilities.
4. **Interactive Architecture Visualizer**: Generated Markdown is inspected for ```mermaid code blocks and rendered interactively as SVG graphics directly inside the web client.
