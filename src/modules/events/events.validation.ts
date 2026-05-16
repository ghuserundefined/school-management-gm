import { z } from 'zod';

export const createEventsSchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateEventsSchema = z.object({
  body: z.object({}).passthrough()
});
