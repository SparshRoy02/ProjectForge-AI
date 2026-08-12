import Chat from '../models/Chat.js';
import Project from '../models/Project.js';
import { streamOllamaResponse, checkOllamaHealth } from '../services/ollamaService.js';
import { extractTextFromPdf, encodeImageToBase64 } from '../services/fileAnalysisService.js';

// @desc    Check Ollama connection health & list available models
// @route   GET /api/ai/health
export const getAiHealth = async (req, res) => {
  const health = await checkOllamaHealth();
  res.json(health);
};

// @desc    Stream Chat AI generation with File / PDF / Image Context
// @route   POST /api/ai/chat/stream
export const streamChat = async (req, res) => {
  try {
    const { chatId, message, model } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message content is required' });
    }

    let chat;
    if (chatId) {
      chat = await Chat.findOne({ _id: chatId, user: req.user._id });
    }

    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        title: message.substring(0, 30) + '...',
        messages: [],
      });
    }

    // Save user message to database
    chat.messages.push({
      sender: 'user',
      text: message,
    });
    await chat.save();

    // Stream from Ollama
    const messagesForAi = chat.messages.map(m => ({ sender: m.sender, text: m.text }));
    const assistantReply = await streamOllamaResponse({
      messages: messagesForAi,
      model: model || process.env.DEFAULT_MODEL || 'llama3.2:3b',
      res,
    });

    if (assistantReply) {
      chat.messages.push({
        sender: 'assistant',
        text: assistantReply,
      });
      await chat.save();
    }

  } catch (error) {
    console.error('[Stream Chat Error]', error);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    }
  }
};

// @desc    Analyze uploaded File (PDF / Image) with Ollama AI
// @route   POST /api/ai/analyze-file
export const analyzeFile = async (req, res) => {
  try {
    const { prompt = 'Analyze this topic/document and extract key technical requirements, architecture suggestions, and project design points.' } = req.body;
    let originalname = 'User Prompt';
    let extractedText = '';
    let imageBase64 = null;

    if (req.file) {
      originalname = req.file.originalname;
      const { mimetype, path: filePath } = req.file;

      if (mimetype === 'application/pdf') {
        console.log('[analyzeFile] Extracting text from PDF:', originalname);
        extractedText = await extractTextFromPdf(filePath);
      } else if (mimetype.startsWith('image/')) {
        console.log('[analyzeFile] Encoding image to base64:', originalname);
        imageBase64 = await encodeImageToBase64(filePath);
      } else {
        // txt / md / json
        const fsModule = await import('fs/promises');
        extractedText = await fsModule.readFile(filePath, 'utf-8');
      }
    }

    const systemPrompt = `You are an expert AI Software Architect. The user uploaded a file named '${originalname}'. Provide detailed technical analysis, architecture suggestions, and code structure recommendations.`;
    
    let combinedUserPrompt = prompt;
    if (extractedText) {
      combinedUserPrompt += `\n\n--- FILE CONTENT (${originalname}) ---\n${extractedText.substring(0, 8000)}`;
    }

    const messages = [
      { sender: 'system', text: systemPrompt },
      {
        sender: 'user',
        text: combinedUserPrompt,
        ...(imageBase64 ? { images: [imageBase64] } : {}),
      },
    ];

    // Save Document record in MongoDB if user is authenticated and file was provided
    if (req.user && req.file) {
      import('../models/Document.js').then(({ default: Document }) => {
        Document.create({
          user: req.user._id,
          originalName: originalname,
          mimeType: req.file.mimetype,
          size: req.file.size,
          filePath: req.file.path,
          extractedText: extractedText ? extractedText.substring(0, 5000) : '',
        }).catch(err => console.warn('[Document Model Save] Skipped:', err.message));
      }).catch(() => {});
    }

    // SSE headers are now set inside streamOllamaResponse automatically
    await streamOllamaResponse({
      messages,
      model: process.env.DEFAULT_MODEL || 'llama3.2:3b',
      res,
    });

  } catch (error) {
    console.error('[Analyze File Error]', error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: error.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message, done: true })}\n\n`);
      res.end();
    }
  }
};

// @desc    Generate Complete AI Project (Architecture, Code, Tech Stack)
// @route   POST /api/ai/generate-project
export const generateProject = async (req, res) => {
  try {
    const { title, description, techStack } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    const prompt = `Generate a comprehensive production-ready architectural blueprint, complete file directory tree, database schema, API endpoints, and key code implementations for a project named "${title}".

Project Description: ${description}
Requested Tech Stack: ${techStack || 'MERN Stack (MongoDB, Express, React, Node.js), Ollama, Docker'}

MANDATORY FEATURES THAT MUST BE COVERED IN THE BLUEPRINT:
1. Authentication (JWT/Bcrypt user login & registration flow)
2. Database Schema (Mongoose models for Users, Projects, Chats, Documents)
3. AI Integration (Ollama / Local LLM integration with custom prompts)
4. Chat Interface (Interactive user-assistant chat UI component)
5. Streaming Responses (Server-Sent Events / SSE real-time token streaming)
6. Markdown Support (Markdown rendering for AI output with code formatting)
7. File Upload (Multer middleware with validation for PDF, Images, Text)
8. PDF Analysis (PDF text extraction and indexing)
9. Image Analysis (Base64 image encoding for vision models)
10. System Documentation & API Specification (REST API endpoints overview)
11. Complete README (Quickstart guide, setup instructions, env vars)
12. System Architecture Diagram (Mermaid JS diagram inside a \`\`\`mermaid code block)

FORMATTING REQUIREMENTS:
- Structure the response with clear Markdown headers.
- Always include a \`\`\`mermaid diagram section.
- Provide clean, functional code snippets for key backend and frontend files.`;

    const messages = [
      { sender: 'system', text: 'You are an elite Senior AI Full-Stack Software Engineer and System Architect.' },
      { sender: 'user', text: prompt }
    ];

    // SSE headers are now set inside streamOllamaResponse automatically
    const generatedText = await streamOllamaResponse({
      messages,
      model: process.env.DEFAULT_MODEL || 'llama3.2:3b',
      res,
    });

    // Save project in database after streaming completes
    if (generatedText) {
      await Project.create({
        user: req.user._id,
        title,
        description,
        techStack: typeof techStack === 'string' ? techStack.split(',').map(s => s.trim()) : techStack,
        architecture: generatedText,
        fileStructure: 'Generated via AI Chat Session',
      }).catch(err => console.warn('[Project Save] DB save skipped:', err.message));
    }

  } catch (error) {
    console.error('[Generate Project Error]', error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: error.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message, done: true })}\n\n`);
      res.end();
    }
  }
};
