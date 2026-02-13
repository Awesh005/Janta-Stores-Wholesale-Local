import express from 'express';
import { getHeroSlides, addHeroSlide, updateHeroSlide, deleteHeroSlide } from '../controllers/heroController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getHeroSlides);
router.post('/', protect, addHeroSlide);
router.put('/:id', protect, updateHeroSlide);
router.delete('/:id', protect, deleteHeroSlide);

export default router;
