import { z } from 'zod';

export const createStudentSchema = z.object({
  body: z.object({
    schoolLogo: z.string().url().optional(),
    studentPhoto: z.string().url().optional(),
    schoolName: z.string().min(1),
    studentName: z.string().min(1),
    dateOfBirth: z.string().datetime(),
    bloodGroup: z.string().min(1),
    registrationNumber: z.string().min(1),
    className: z.union([z.string(), z.number()]).optional(),
    section: z.string().optional(),
    fatherName: z.string().min(1),
    motherName: z.string().min(1),
    contactNumber: z.string().min(10),
    email: z.string().email().optional(),
    fullAddress: z.string().min(1),
    feeDetails: z.object({
      miscellaneousFee: z.number().optional(),
      monthlyFee: z.number().optional(),
      courseFee: z.number().optional()
    }).optional(),
    medicalDetails: z.string().optional(),
    uniformDetails: z.string().optional(),
    otherItems: z.any().optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'ALUMNI']).optional(),
  })
});

export const updateStudentSchema = z.object({
  body: createStudentSchema.shape.body.partial()
});
