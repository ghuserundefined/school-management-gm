import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { admissionsService } from './admissions.service';

export const admissionsController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await admissionsService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Admissions created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await admissionsService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Admissions retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await admissionsService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Admissions retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await admissionsService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Admissions updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await admissionsService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Admissions deleted successfully'));
  })
};
