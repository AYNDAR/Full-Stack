import { Request, Response } from 'express';
import MenuItem from '../models/MenuItem';

export const getAllMenuItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, featured } = req.query;
    const filter: Record<string, unknown> = { isAvailable: true };
    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;

    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    res.json({ success: true, data: items, count: items.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch menu items' });
  }
};

export const getMenuItemById = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      res.status(404).json({ success: false, message: 'Menu item not found' });
      return;
    }
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch menu item' });
  }
};

export const createMenuItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = new MenuItem(req.body);
    await item.save();
    res.status(201).json({ success: true, data: item, message: 'Menu item created' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to create menu item' });
  }
};

export const updateMenuItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      res.status(404).json({ success: false, message: 'Menu item not found' });
      return;
    }
    res.json({ success: true, data: item, message: 'Menu item updated' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to update menu item' });
  }
};

export const deleteMenuItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).json({ success: false, message: 'Menu item not found' });
      return;
    }
    res.json({ success: true, message: 'Menu item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete menu item' });
  }
};
