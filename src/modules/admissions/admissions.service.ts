import { admissionsRepository } from './admissions.repository';
import { ApiError } from '../../utils/ApiError';

export const admissionsService = {
  create: async (data: any) => {
    return await admissionsRepository.create(data);
  },
  getAll: async (query: any) => {
    return await admissionsRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await admissionsRepository.findById(id);
    if (!record) throw new ApiError(404, 'Admissions not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await admissionsService.getById(id);
    return await admissionsRepository.update(id, data);
  },
  delete: async (id: string) => {
    await admissionsService.getById(id);
    return await admissionsRepository.delete(id);
  }
};
