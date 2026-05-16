import { Router } from 'express';
import { contactsController } from './contacts.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', contactsController.getAll);
router.get('/:id', contactsController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), contactsController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), contactsController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), contactsController.delete);

export default router;
