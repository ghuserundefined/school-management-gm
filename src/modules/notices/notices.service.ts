import { noticesRepository } from './notices.repository';
import { ApiError } from '../../utils/ApiError';

export const noticesService = {
  create: async (data: any) => {
    return await noticesRepository.create(data);
  },
  getAll: async (query: any) => {
    return await noticesRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await noticesRepository.findById(id);
    if (!record) throw new ApiError(404, 'Notices not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await noticesService.getById(id);
    return await noticesRepository.update(id, data);
  },
  delete: async (id: string) => {
    await noticesService.getById(id);
    return await noticesRepository.delete(id);
  }
};
