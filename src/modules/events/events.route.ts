import { Router } from 'express';
import { eventsController } from './events.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', eventsController.getAll);
router.get('/:id', eventsController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), eventsController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), eventsController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), eventsController.delete);

export default router;
