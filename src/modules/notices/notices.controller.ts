import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { noticesService } from './notices.service';

export const noticesController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await noticesService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Notices created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await noticesService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Notices retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await noticesService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Notices retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await noticesService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Notices updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await noticesService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Notices deleted successfully'));
  })
};
