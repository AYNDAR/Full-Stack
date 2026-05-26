import { Request, Response } from 'express';
import GalleryImage from '../models/GalleryImage';

export const getAllGalleryImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category } = req.query;
    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;

    const images = await GalleryImage.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: images, count: images.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch gallery images' });
  }
};

export const createGalleryImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const image = new GalleryImage(req.body);
    await image.save();
    res.status(201).json({ success: true, data: image, message: 'Image added to gallery' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to add image' });
  }
};
