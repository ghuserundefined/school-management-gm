import { z } from 'zod';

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
