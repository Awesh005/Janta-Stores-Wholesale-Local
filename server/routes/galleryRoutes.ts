import express from 'express';
import { getGalleryItems, addGalleryItem, deleteGalleryItem } from '../controllers/galleryController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getGalleryItems);
router.post('/', protect, addGalleryItem);
router.delete('/:id', protect, deleteGalleryItem);

export default router;
