import express from 'express';
import { getUserChats, getChatById, deleteChat, getUserProjects, getProjectById, deleteProject } from '../controllers/dataController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Chats
router.get('/chats', protect, getUserChats);
router.get('/chats/:id', protect, getChatById);
router.delete('/chats/:id', protect, deleteChat);

// Projects
router.get('/projects', protect, getUserProjects);
router.get('/projects/:id', protect, getProjectById);
router.delete('/projects/:id', protect, deleteProject);

export default router;
