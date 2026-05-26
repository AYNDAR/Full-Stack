import { Request, Response } from 'express';
import Reservation from '../models/Reservation';

export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();
    res.status(201).json({
      success: true,
      data: reservation,
      message: 'Reservation confirmed! We look forward to seeing you.',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to create reservation' });
  }
};

export const getAllReservations = async (req: Request, res: Response): Promise<void> => {
  try {
    const reservations = await Reservation.find().sort({ date: 1 });
    res.json({ success: true, data: reservations, count: reservations.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch reservations' });
  }
};

export const updateReservationStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!reservation) {
      res.status(404).json({ success: false, message: 'Reservation not found' });
      return;
    }
    res.json({ success: true, data: reservation, message: 'Reservation updated' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to update reservation' });
  }
};
