import { Router } from 'express';
import { admissionsController } from './admissions.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', admissionsController.getAll);
router.get('/:id', admissionsController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), admissionsController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), admissionsController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), admissionsController.delete);

export default router;
