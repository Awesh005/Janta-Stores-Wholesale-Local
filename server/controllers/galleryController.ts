import { Request, Response } from 'express';
import GalleryItem from '../models/GalleryItem';

export const getGalleryItems = async (req: Request, res: Response) => {
    try {
        const items = await GalleryItem.find().sort({ createdAt: -1 });
        res.status(200).json({ data: items });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch gallery items' });
    }
};

export const addGalleryItem = async (req: Request, res: Response) => {
    try {
        const { src, title, category } = req.body;
        const newItem = await GalleryItem.create({ src, title, category });
        res.status(201).json({ data: newItem });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add gallery item' });
    }
};

export const deleteGalleryItem = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await GalleryItem.findByIdAndDelete(id);
        res.status(200).json({ message: 'Gallery item deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete gallery item' });
    }
};
