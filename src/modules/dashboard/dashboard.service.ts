import { dashboardRepository } from './dashboard.repository';

export const dashboardService = {
  getStats: async () => {
    return await dashboardRepository.getStats();
  }
};
