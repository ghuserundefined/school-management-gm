import { Router } from 'express';
import { staffController } from './staff.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', staffController.getAll);
router.get('/:id', staffController.getById);
import { createStaffSchema, updateStaffSchema } from './staff.validation';

router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createStaffSchema), staffController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateStaffSchema), staffController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), staffController.delete);

export default router;
