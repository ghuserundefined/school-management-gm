import { usersRepository } from './users.repository';
import { ApiError } from '../../utils/ApiError';

export const usersService = {
  create: async (data: any) => {
    return await usersRepository.create(data);
  },
  getAll: async (query: any) => {
    return await usersRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await usersRepository.findById(id);
    if (!record) throw new ApiError(404, 'Users not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await usersService.getById(id);
    return await usersRepository.update(id, data);
  },
  delete: async (id: string) => {
    await usersService.getById(id);
    return await usersRepository.delete(id);
  }
};
