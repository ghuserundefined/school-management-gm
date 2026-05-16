import { z } from 'zod';

export const createAdmissionsSchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateAdmissionsSchema = z.object({
  body: z.object({}).passthrough()
});
