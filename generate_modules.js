const fs = require('fs');
const path = require('path');

const modules = [
  { name: 'users', model: 'user' },
  { name: 'students', model: 'student' },
  { name: 'teachers', model: 'teacher' },
  { name: 'notices', model: 'notice' },
  { name: 'events', model: 'event' },
  { name: 'gallery', model: 'gallery' },
  { name: 'admissions', model: 'admission' },
  { name: 'contacts', model: 'contactMessage' }
];

const basePath = path.join(__dirname, 'src', 'modules');

// Helper to capitalize first letter
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Generate standard CRUD modules
modules.forEach(({ name, model }) => {
  const modPath = path.join(basePath, name);
  if (!fs.existsSync(modPath)) fs.mkdirSync(modPath, { recursive: true });

  // Route
  fs.writeFileSync(path.join(modPath, `${name}.route.ts`), `import { Router } from 'express';
import { ${name}Controller } from './${name}.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', ${name}Controller.getAll);
router.get('/:id', ${name}Controller.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), ${name}Controller.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), ${name}Controller.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), ${name}Controller.delete);

export default router;
`);

  // Controller
  fs.writeFileSync(path.join(modPath, `${name}.controller.ts`), `import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { ${name}Service } from './${name}.service';

export const ${name}Controller = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await ${name}Service.create(req.body);
    res.status(201).json(new ApiResponse(201, result, '${capitalize(name)} created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await ${name}Service.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, '${capitalize(name)} retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await ${name}Service.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, '${capitalize(name)} retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await ${name}Service.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, '${capitalize(name)} updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await ${name}Service.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, '${capitalize(name)} deleted successfully'));
  })
};
`);

  // Service
  fs.writeFileSync(path.join(modPath, `${name}.service.ts`), `import { ${name}Repository } from './${name}.repository';
import { ApiError } from '../../utils/ApiError';

export const ${name}Service = {
  create: async (data: any) => {
    return await ${name}Repository.create(data);
  },
  getAll: async (query: any) => {
    return await ${name}Repository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await ${name}Repository.findById(id);
    if (!record) throw new ApiError(404, '${capitalize(name)} not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await ${name}Service.getById(id);
    return await ${name}Repository.update(id, data);
  },
  delete: async (id: string) => {
    await ${name}Service.getById(id);
    return await ${name}Repository.delete(id);
  }
};
`);

  // Repository
  fs.writeFileSync(path.join(modPath, `${name}.repository.ts`), `import prisma from '../../prisma';

export const ${name}Repository = {
  create: async (data: any) => {
    return await prisma.${model}.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.${model}.findMany();
  },
  findById: async (id: string) => {
    return await prisma.${model}.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.${model}.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.${model}.delete({ where: { id } });
  }
};
`);

  // Validation
  fs.writeFileSync(path.join(modPath, `${name}.validation.ts`), `import { z } from 'zod';

export const create${capitalize(name)}Schema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const update${capitalize(name)}Schema = z.object({
  body: z.object({}).passthrough()
});
`);
});

// Create Auth Module manually
const authPath = path.join(basePath, 'auth');
if (!fs.existsSync(authPath)) fs.mkdirSync(authPath, { recursive: true });

fs.writeFileSync(path.join(authPath, 'auth.route.ts'), `import { Router } from 'express';
import { authController } from './auth.controller';
import { validate } from '../../middleware/validate.middleware';
import { loginSchema, registerSchema } from './auth.validation';

const router = Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);

export default router;
`);

fs.writeFileSync(path.join(authPath, 'auth.controller.ts'), `import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { authService } from './auth.service';

export const authController = {
  register: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.register(req.body);
    res.status(201).json(new ApiResponse(201, result, 'User registered successfully'));
  }),
  login: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body);
    res.status(200).json(new ApiResponse(200, result, 'Login successful'));
  })
};
`);

fs.writeFileSync(path.join(authPath, 'auth.service.ts'), `import { authRepository } from './auth.repository';
import { ApiError } from '../../utils/ApiError';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';

export const authService = {
  register: async (data: any) => {
    const existingUser = await authRepository.findByEmail(data.email);
    if (existingUser) throw new ApiError(400, 'Email already registered');

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await authRepository.create({ ...data, password: hashedPassword });
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
  login: async (data: any) => {
    const user = await authRepository.findByEmail(data.email);
    if (!user) throw new ApiError(401, 'Invalid email or password');

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) throw new ApiError(401, 'Invalid email or password');

    const accessToken = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
    const refreshToken = jwt.sign({ id: user.id }, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, accessToken, refreshToken };
  }
};
`);

fs.writeFileSync(path.join(authPath, 'auth.repository.ts'), `import prisma from '../../prisma';

export const authRepository = {
  create: async (data: any) => {
    return await prisma.user.create({ data });
  },
  findByEmail: async (email: string) => {
    return await prisma.user.findUnique({ where: { email } });
  }
};
`);

fs.writeFileSync(path.join(authPath, 'auth.validation.ts'), `import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().min(2),
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1),
  })
});
`);

// Dashboard Module
const dashPath = path.join(basePath, 'dashboard');
if (!fs.existsSync(dashPath)) fs.mkdirSync(dashPath, { recursive: true });

fs.writeFileSync(path.join(dashPath, 'dashboard.route.ts'), `import { Router } from 'express';
import { dashboardController } from './dashboard.controller';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();

router.get('/stats', authenticate, dashboardController.getStats);

export default router;
`);

fs.writeFileSync(path.join(dashPath, 'dashboard.controller.ts'), `import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { dashboardService } from './dashboard.service';

export const dashboardController = {
  getStats: asyncHandler(async (req: Request, res: Response) => {
    const result = await dashboardService.getStats();
    res.status(200).json(new ApiResponse(200, result, 'Dashboard stats retrieved'));
  })
};
`);

fs.writeFileSync(path.join(dashPath, 'dashboard.service.ts'), `import { dashboardRepository } from './dashboard.repository';

export const dashboardService = {
  getStats: async () => {
    return await dashboardRepository.getStats();
  }
};
`);

fs.writeFileSync(path.join(dashPath, 'dashboard.repository.ts'), `import prisma from '../../prisma';

export const dashboardRepository = {
  getStats: async () => {
    const [totalStudents, totalTeachers, totalNotices, totalAdmissions] = await Promise.all([
      prisma.student.count(),
      prisma.teacher.count(),
      prisma.notice.count(),
      prisma.admission.count()
    ]);
    return { totalStudents, totalTeachers, totalNotices, totalAdmissions };
  }
};
`);

console.log('All modules generated successfully.');
