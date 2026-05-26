import { Request, Response } from 'express';
import ContactMessage from '../models/ContactMessage';

export const createContactMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const message = new ContactMessage(req.body);
    await message.save();
    res.status(201).json({
      success: true,
      data: message,
      message: 'Message received! We\'ll get back to you within 24 hours.',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to send message' });
  }
};

export const getAllMessages = async (req: Request, res: Response): Promise<void> => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages, count: messages.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch messages' });
  }
};
