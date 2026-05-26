import { Router } from 'express';
import { getAllGalleryImages, createGalleryImage } from '../controllers/galleryController';

const router = Router();

router.get('/', getAllGalleryImages);
router.post('/', createGalleryImage);

export default router;
