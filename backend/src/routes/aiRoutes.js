import express from 'express';
import { streamChat, analyzeFile, generateProject, getAiHealth } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/health', getAiHealth);
router.post('/chat/stream', protect, streamChat);
router.post('/analyze-file', protect, upload.single('file'), analyzeFile);
router.post('/generate-project', protect, generateProject);

export default router;
