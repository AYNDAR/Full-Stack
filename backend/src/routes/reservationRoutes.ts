import { Router } from 'express';
import {
  createReservation,
  getAllReservations,
  updateReservationStatus,
} from '../controllers/reservationController';
import { validateReservation } from '../middleware/validation';

const router = Router();

router.get('/', getAllReservations);
router.post('/', validateReservation, createReservation);
router.patch('/:id/status', updateReservationStatus);

export default router;
