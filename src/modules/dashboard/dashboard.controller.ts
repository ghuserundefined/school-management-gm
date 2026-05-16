import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import { dashboardService } from './dashboard.service';

export const dashboardController = {
  getStats: asyncHandler(async (req: Request, res: Response) => {
    const result = await dashboardService.getStats();
    res.status(200).json(new ApiResponse(200, result, 'Dashboard stats retrieved'));
  })
};
