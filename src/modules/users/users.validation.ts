import { z } from 'zod';

export const createUsersSchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateUsersSchema = z.object({
  body: z.object({}).passthrough()
});
