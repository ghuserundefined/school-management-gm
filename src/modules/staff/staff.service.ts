import { staffRepository } from './staff.repository';
import { ApiError } from '../../utils/ApiError';

export const staffService = {
  create: async (data: any) => {
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    if (data.dateOfJoining) data.dateOfJoining = new Date(data.dateOfJoining);
    return await staffRepository.create(data);
  },
  getAll: async (query: any) => {
    const { search, type, status, page, limit, sortBy, sortOrder } = query;
    return await staffRepository.findAll(
      { search, type, status },
      { page, limit, sortBy, sortOrder }
    );
  },
  getById: async (id: string) => {
    const record = await staffRepository.findById(id);
    if (!record) throw new ApiError(404, 'Staff not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await staffService.getById(id);
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    if (data.dateOfJoining) data.dateOfJoining = new Date(data.dateOfJoining);
    return await staffRepository.update(id, data);
  },
  delete: async (id: string) => {
    await staffService.getById(id);
    return await staffRepository.delete(id);
  }
};
