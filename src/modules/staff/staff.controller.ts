import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { staffService } from './staff.service';

export const staffController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Staff created successfully'));
  }),
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Staff retrieved successfully'));
  }),
  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Staff retrieved successfully'));
  }),
  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await staffService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Staff updated successfully'));
  }),
  delete: asyncHandler(async (req: Request, res: Response) => {
    await staffService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Staff deleted successfully'));
  })
};
