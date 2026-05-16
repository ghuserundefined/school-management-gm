const fs = require('fs');
const path = require('path');

// 1. Update schema.prisma
const schemaPath = path.join(__dirname, 'prisma', 'schema.prisma');
let schema = fs.readFileSync(schemaPath, 'utf-8');

const studentRegex = /model Student \{[\s\S]*?\}/;
const newStudentModel = `model Student {
  id                 String        @id @default(uuid())
  schoolLogo         String?
  studentPhoto       String?
  schoolName         String
  studentName        String
  dateOfBirth        DateTime
  bloodGroup         String
  registrationNumber String        @unique
  fatherName         String
  motherName         String
  contactNumber      String
  email              String?

  // Address Details
  fullAddress        String

  // Fee Details
  miscellaneousFee   Float?
  monthlyFee         Float?
  courseFee          Float?

  // Medical & Uniform
  medicalDetails     String?
  uniformDetails     String?

  // Additional
  otherItems         Json?
  status             StudentStatus @default(ACTIVE)
  createdAt          DateTime      @default(now())
  updatedAt          DateTime      @updatedAt
}`;

schema = schema.replace(studentRegex, newStudentModel);

if (!schema.includes('model Staff')) {
  schema += `

enum StaffStatus {
  ACTIVE
  INACTIVE
}

model Staff {
  id                        String      @id @default(uuid())
  staffName                 String
  fatherName                String
  motherName                String
  type                      String
  postName                  String
  dateOfJoining             DateTime
  dateOfBirth               DateTime
  educationalQualification  String
  extraCurriculumActivities String?
  mobileNumber              String
  emailAddress              String      @unique
  aadhaarNumber             String      @unique
  photoUrl                  String?
  status                    StaffStatus @default(ACTIVE)

  // Address Object
  village                   String
  post                      String
  policeStation             String
  district                  String
  pinCode                   String
  state                     String

  createdAt                 DateTime    @default(now())
  updatedAt                 DateTime    @updatedAt
}
`;
}

fs.writeFileSync(schemaPath, schema);

// 2. Update Student Module Repository & Service for Pagination/Search
const stdModPath = path.join(__dirname, 'src', 'modules', 'students');
fs.writeFileSync(path.join(stdModPath, 'students.repository.ts'), `import prisma from '../../prisma';
import { Prisma } from '@prisma/client';

export const studentsRepository = {
  create: async (data: Prisma.StudentCreateInput) => {
    return await prisma.student.create({ data });
  },
  findAll: async (filters: any, options: any) => {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.StudentWhereInput = {};
    if (filters.search) {
      where.OR = [
        { studentName: { contains: filters.search, mode: 'insensitive' } },
        { registrationNumber: { contains: filters.search, mode: 'insensitive' } }
      ];
    }
    if (filters.status) where.status = filters.status;

    const [data, total] = await Promise.all([
      prisma.student.findMany({
        where,
        skip: Number(skip),
        take: Number(limit),
        orderBy: { [sortBy]: sortOrder }
      }),
      prisma.student.count({ where })
    ]);

    return {
      data,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    };
  },
  findById: async (id: string) => {
    return await prisma.student.findUnique({ where: { id } });
  },
  update: async (id: string, data: Prisma.StudentUpdateInput) => {
    return await prisma.student.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.student.delete({ where: { id } });
  }
};
`);

fs.writeFileSync(path.join(stdModPath, 'students.service.ts'), `import { studentsRepository } from './students.repository';
import { ApiError } from '../../utils/ApiError';

export const studentsService = {
  create: async (data: any) => {
    // Parse Date fields if necessary
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    return await studentsRepository.create(data);
  },
  getAll: async (query: any) => {
    const { search, status, page, limit, sortBy, sortOrder } = query;
    return await studentsRepository.findAll(
      { search, status },
      { page, limit, sortBy, sortOrder }
    );
  },
  getById: async (id: string) => {
    const record = await studentsRepository.findById(id);
    if (!record) throw new ApiError(404, 'Student not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await studentsService.getById(id);
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    return await studentsRepository.update(id, data);
  },
  delete: async (id: string) => {
    await studentsService.getById(id);
    return await studentsRepository.delete(id);
  }
};
`);

// 3. Create Staff Module
const staffPath = path.join(__dirname, 'src', 'modules', 'staff');
if (!fs.existsSync(staffPath)) fs.mkdirSync(staffPath, { recursive: true });

fs.writeFileSync(path.join(staffPath, 'staff.route.ts'), `import { Router } from 'express';
import { staffController } from './staff.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticate, authorize } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', staffController.getAll);
router.get('/:id', staffController.getById);
router.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), staffController.create);
router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), staffController.update);
router.delete('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), staffController.delete);

export default router;
`);

fs.writeFileSync(path.join(staffPath, 'staff.controller.ts'), `import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { staffService } from './staff.service';

export const staffController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Staff created successfully'));
  }),
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Staff retrieved successfully'));
  }),
  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Staff retrieved successfully'));
  }),
  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Staff updated successfully'));
  }),
  delete: asyncHandler(async (req: Request, res: Response) => {
    await staffService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Staff deleted successfully'));
  })
};
`);

fs.writeFileSync(path.join(staffPath, 'staff.service.ts'), `import { staffRepository } from './staff.repository';
import { ApiError } from '../../utils/ApiError';

export const staffService = {
  create: async (data: any) => {
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    if (data.dateOfJoining) data.dateOfJoining = new Date(data.dateOfJoining);
    return await staffRepository.create(data);
  },
  getAll: async (query: any) => {
    const { search, type, status, page, limit, sortBy, sortOrder } = query;
    return await staffRepository.findAll(
      { search, type, status },
      { page, limit, sortBy, sortOrder }
    );
  },
  getById: async (id: string) => {
    const record = await staffRepository.findById(id);
    if (!record) throw new ApiError(404, 'Staff not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await staffService.getById(id);
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    if (data.dateOfJoining) data.dateOfJoining = new Date(data.dateOfJoining);
    return await staffRepository.update(id, data);
  },
  delete: async (id: string) => {
    await staffService.getById(id);
    return await staffRepository.delete(id);
  }
};
`);

fs.writeFileSync(path.join(staffPath, 'staff.repository.ts'), `import prisma from '../../prisma';
import { Prisma } from '@prisma/client';

export const staffRepository = {
  create: async (data: Prisma.StaffCreateInput) => {
    return await prisma.staff.create({ data });
  },
  findAll: async (filters: any, options: any) => {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.StaffWhereInput = {};
    if (filters.search) {
      where.OR = [
        { staffName: { contains: filters.search, mode: 'insensitive' } },
        { mobileNumber: { contains: filters.search, mode: 'insensitive' } },
        { emailAddress: { contains: filters.search, mode: 'insensitive' } }
      ];
    }
    if (filters.type) where.type = filters.type;
    if (filters.status) where.status = filters.status;

    const [data, total] = await Promise.all([
      prisma.staff.findMany({
        where,
        skip: Number(skip),
        take: Number(limit),
        orderBy: { [sortBy]: sortOrder }
      }),
      prisma.staff.count({ where })
    ]);

    return {
      data,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    };
  },
  findById: async (id: string) => {
    return await prisma.staff.findUnique({ where: { id } });
  },
  update: async (id: string, data: Prisma.StaffUpdateInput) => {
    return await prisma.staff.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.staff.delete({ where: { id } });
  }
};
`);

// Validation Staff
fs.writeFileSync(path.join(staffPath, 'staff.validation.ts'), `import { z } from 'zod';

export const createStaffSchema = z.object({
  body: z.object({
    staffName: z.string().min(1),
    fatherName: z.string().min(1),
    motherName: z.string().min(1),
    type: z.string().min(1),
    postName: z.string().min(1),
    dateOfJoining: z.string().datetime(),
    dateOfBirth: z.string().datetime(),
    educationalQualification: z.string().min(1),
    extraCurriculumActivities: z.string().optional(),
    mobileNumber: z.string().min(10),
    emailAddress: z.string().email(),
    aadhaarNumber: z.string().length(12),
    photoUrl: z.string().url().optional(),
    status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
    village: z.string().min(1),
    post: z.string().min(1),
    policeStation: z.string().min(1),
    district: z.string().min(1),
    pinCode: z.string().min(1),
    state: z.string().min(1),
  })
});

export const updateStaffSchema = z.object({
  body: z.object({
    staffName: z.string().min(1),
    fatherName: z.string().min(1),
    motherName: z.string().min(1),
    type: z.string().min(1),
    postName: z.string().min(1),
    dateOfJoining: z.string().datetime(),
    dateOfBirth: z.string().datetime(),
    educationalQualification: z.string().min(1),
    extraCurriculumActivities: z.string().optional(),
    mobileNumber: z.string().min(10),
    emailAddress: z.string().email(),
    aadhaarNumber: z.string().length(12),
    photoUrl: z.string().url().optional(),
    status: z.enum(['ACTIVE', 'INACTIVE']),
    village: z.string().min(1),
    post: z.string().min(1),
    policeStation: z.string().min(1),
    district: z.string().min(1),
    pinCode: z.string().min(1),
    state: z.string().min(1),
  }).partial()
});
`);

// Validation Student
fs.writeFileSync(path.join(stdModPath, 'students.validation.ts'), `import { z } from 'zod';

export const createStudentSchema = z.object({
  body: z.object({
    schoolLogo: z.string().url().optional(),
    studentPhoto: z.string().url().optional(),
    schoolName: z.string().min(1),
    studentName: z.string().min(1),
    dateOfBirth: z.string().datetime(),
    bloodGroup: z.string().min(1),
    registrationNumber: z.string().min(1),
    fatherName: z.string().min(1),
    motherName: z.string().min(1),
    contactNumber: z.string().min(10),
    email: z.string().email().optional(),
    fullAddress: z.string().min(1),
    miscellaneousFee: z.number().optional(),
    monthlyFee: z.number().optional(),
    courseFee: z.number().optional(),
    medicalDetails: z.string().optional(),
    uniformDetails: z.string().optional(),
    otherItems: z.any().optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'ALUMNI']).optional(),
  })
});

export const updateStudentSchema = z.object({
  body: createStudentSchema.shape.body.partial()
});
`);

// 4. Register Staff Routes
const routesIndex = path.join(__dirname, 'src', 'routes', 'index.ts');
let routes = fs.readFileSync(routesIndex, 'utf-8');
if (!routes.includes('staffRoutes')) {
  routes = routes.replace("import userRoutes from '../modules/users/users.route';", "import userRoutes from '../modules/users/users.route';\\nimport staffRoutes from '../modules/staff/staff.route';");
  routes = routes.replace("{ path: '/dashboard', route: dashboardRoutes }", "{ path: '/dashboard', route: dashboardRoutes },\\n  { path: '/staff', route: staffRoutes }");
  fs.writeFileSync(routesIndex, routes);
}

// 5. Update students route validation
const stdRoute = path.join(stdModPath, 'students.route.ts');
let stdRouteStr = fs.readFileSync(stdRoute, 'utf-8');
stdRouteStr = stdRouteStr.replace(/router\.post\('\/', authenticate, authorize\('SUPER_ADMIN', 'ADMIN'\), studentsController\.create\);/, "import { createStudentSchema, updateStudentSchema } from './students.validation';\\n\\nrouter.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createStudentSchema), studentsController.create);");
stdRouteStr = stdRouteStr.replace(/router\.patch\('\/:id', authenticate, authorize\('SUPER_ADMIN', 'ADMIN'\), studentsController\.update\);/, "router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateStudentSchema), studentsController.update);");
fs.writeFileSync(stdRoute, stdRouteStr);

// 6. Update staff route validation
const staffRoute = path.join(staffPath, 'staff.route.ts');
let staffRouteStr = fs.readFileSync(staffRoute, 'utf-8');
staffRouteStr = staffRouteStr.replace(/router\.post\('\/', authenticate, authorize\('SUPER_ADMIN', 'ADMIN'\), staffController\.create\);/, "import { createStaffSchema, updateStaffSchema } from './staff.validation';\\n\\nrouter.post('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(createStaffSchema), staffController.create);");
staffRouteStr = staffRouteStr.replace(/router\.patch\('\/:id', authenticate, authorize\('SUPER_ADMIN', 'ADMIN'\), staffController\.update\);/, "router.patch('/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), validate(updateStaffSchema), staffController.update);");
fs.writeFileSync(staffRoute, staffRouteStr);

console.log('Update completed successfully');
