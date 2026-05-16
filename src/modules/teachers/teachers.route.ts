import { Router } from 'express';
import { teachersController } from './teachers.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', teachersController.getAll);
router.get('/:id', teachersController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), teachersController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), teachersController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), teachersController.delete);

export default router;
