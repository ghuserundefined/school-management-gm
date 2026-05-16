import { Router } from 'express';
import { usersController } from './users.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', usersController.getAll);
router.get('/:id', usersController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), usersController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), usersController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), usersController.delete);

export default router;
