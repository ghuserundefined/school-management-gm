import { Router } from 'express';
import { galleryController } from './gallery.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', galleryController.getAll);
router.get('/:id', galleryController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), galleryController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), galleryController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), galleryController.delete);

export default router;
