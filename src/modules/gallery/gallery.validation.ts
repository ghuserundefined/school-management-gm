import { z } from 'zod';

export const createGallerySchema = z.object({
  body: z.object({}).passthrough() // Replace with actual schema based on prisma models
});

export const updateGallerySchema = z.object({
  body: z.object({}).passthrough()
});
