import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { galleryService } from './gallery.service';

export const galleryController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await galleryService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Gallery created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await galleryService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Gallery retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await galleryService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Gallery retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await galleryService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Gallery updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await galleryService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Gallery deleted successfully'));
  })
};
