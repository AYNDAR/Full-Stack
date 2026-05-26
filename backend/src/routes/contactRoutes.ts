import { Router } from 'express';
import { createContactMessage, getAllMessages } from '../controllers/contactController';
import { validateContact } from '../middleware/validation';

const router = Router();

router.get('/', getAllMessages);
router.post('/', validateContact, createContactMessage);

export default router;
