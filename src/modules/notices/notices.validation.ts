import { z } from 'zod';

export const createNoticesSchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateNoticesSchema = z.object({
  body: z.object({}).passthrough()
});
