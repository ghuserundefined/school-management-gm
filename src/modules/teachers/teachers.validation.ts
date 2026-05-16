import { z } from 'zod';

export const createTeachersSchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateTeachersSchema = z.object({
  body: z.object({}).passthrough()
});
