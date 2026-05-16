import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { eventsService } from './events.service';

export const eventsController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await eventsService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Events created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await eventsService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Events retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await eventsService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Events retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await eventsService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Events updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await eventsService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Events deleted successfully'));
  })
};
