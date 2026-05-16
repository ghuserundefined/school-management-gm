import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { studentsService } from './students.service';

export const studentsController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await studentsService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Students created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await studentsService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Students retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await studentsService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Students retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await studentsService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Students updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await studentsService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Students deleted successfully'));
  })
};
