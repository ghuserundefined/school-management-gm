import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { teachersService } from './teachers.service';

export const teachersController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await teachersService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Teachers created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await teachersService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Teachers retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await teachersService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Teachers retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await teachersService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Teachers updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await teachersService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Teachers deleted successfully'));
  })
};
