import { Router } from 'express';
import {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menuController';
import { validateMenuItem } from '../middleware/validation';

const router = Router();

router.get('/', getAllMenuItems);
router.get('/:id', getMenuItemById);
router.post('/', validateMenuItem, createMenuItem);
router.put('/:id', validateMenuItem, updateMenuItem);
router.delete('/:id', deleteMenuItem);

export default router;
