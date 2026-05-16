import { z } from 'zod';

export const createContactsSchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateContactsSchema = z.object({
  body: z.object({}).passthrough()
});
