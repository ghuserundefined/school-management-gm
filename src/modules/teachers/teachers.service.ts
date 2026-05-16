import { teachersRepository } from './teachers.repository';
import { ApiError } from '../../utils/ApiError';

export const teachersService = {
  create: async (data: any) => {
    return await teachersRepository.create(data);
  },
  getAll: async (query: any) => {
    return await teachersRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await teachersRepository.findById(id);
    if (!record) throw new ApiError(404, 'Teachers not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await teachersService.getById(id);
    return await teachersRepository.update(id, data);
  },
  delete: async (id: string) => {
    await teachersService.getById(id);
    return await teachersRepository.delete(id);
  }
};
