import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { contactsService } from './contacts.service';

export const contactsController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await contactsService.create(req.body);
    res.status(201).json(new ApiResponse(201, result, 'Contacts created successfully'));
  }),

  getAll: asyncHandler(async (req: Request, res: Response) => {
    const result = await contactsService.getAll(req.query);
    res.status(200).json(new ApiResponse(200, result, 'Contacts retrieved successfully'));
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await contactsService.getById(req.params.id);
    res.status(200).json(new ApiResponse(200, result, 'Contacts retrieved successfully'));
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await contactsService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, result, 'Contacts updated successfully'));
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    await contactsService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Contacts deleted successfully'));
  })
};
