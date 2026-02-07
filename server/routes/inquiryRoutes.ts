
import express from 'express';
import { createInquiry, getInquiries, updateInquiryStatus, deleteInquiry } from '../controllers/inquiryController';
import { protect, admin } from '../middleware/authMiddleware';
import { validateInquiry } from '../middleware/validationMiddleware';

const router = express.Router();

// Public route to submit inquiry - with validation
router.post('/', validateInquiry, createInquiry);

// Protected routes
router.get('/', protect, admin, getInquiries);
router.patch('/:id', protect, admin, updateInquiryStatus);
router.delete('/:id', protect, admin, deleteInquiry);

export default router;
