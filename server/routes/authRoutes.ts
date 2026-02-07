
import express from 'express';
import { login, logout, getProfile } from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';
import { authLimiter } from '../middleware/rateLimitMiddleware';
import { validateAuth } from '../middleware/validationMiddleware';

const router = express.Router();

router.post('/login', authLimiter, validateAuth, login);
router.post('/logout', protect, logout);
router.get('/profile', protect, getProfile);

export default router;
