import { Router } from 'express';
import { noticesController } from './notices.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', noticesController.getAll);
router.get('/:id', noticesController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), noticesController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), noticesController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), noticesController.delete);

export default router;
