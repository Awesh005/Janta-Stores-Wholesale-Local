
import express from 'express';
import { getActivityLogs } from '../controllers/activityController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', protect, admin, getActivityLogs);

export default router;
