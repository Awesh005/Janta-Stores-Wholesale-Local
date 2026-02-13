import { Request, Response } from 'express';
import HeroSlide from '../models/HeroSlide';

export const getHeroSlides = async (req: Request, res: Response) => {
    try {
        const slides = await HeroSlide.find().sort({ createdAt: -1 });
        res.status(200).json({ data: slides });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch hero slides' });
    }
};

export const addHeroSlide = async (req: Request, res: Response) => {
    try {
        const { image, title, subtitle } = req.body;
        const newSlide = await HeroSlide.create({ image, title, subtitle });
        res.status(201).json({ data: newSlide });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add hero slide' });
    }
};

export const updateHeroSlide = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updatedSlide = await HeroSlide.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ data: updatedSlide });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update hero slide' });
    }
};

export const deleteHeroSlide = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await HeroSlide.findByIdAndDelete(id);
        res.status(200).json({ message: 'Hero slide deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete hero slide' });
    }
};
