import { Router } from 'express';
import { studentsController } from './students.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', studentsController.getAll);
router.get('/:id', studentsController.getById);
import { createStudentSchema, updateStudentSchema } from './students.validation';

router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createStudentSchema), studentsController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateStudentSchema), studentsController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), studentsController.delete);

export default router;
