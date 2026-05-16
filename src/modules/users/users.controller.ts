import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { usersService } from './users.service';

export const usersController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await usersService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Users created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await usersService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Users retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await usersService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Users retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await usersService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Users updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await usersService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Users deleted successfully'));
  })
};
