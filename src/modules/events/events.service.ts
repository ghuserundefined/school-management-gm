import { eventsRepository } from './events.repository';
import { ApiError } from '../../utils/ApiError';

export const eventsService = {
  create: async (data: any) => {
    return await eventsRepository.create(data);
  },
  getAll: async (query: any) => {
    return await eventsRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await eventsRepository.findById(id);
    if (!record) throw new ApiError(404, 'Events not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await eventsService.getById(id);
    return await eventsRepository.update(id, data);
  },
  delete: async (id: string) => {
    await eventsService.getById(id);
    return await eventsRepository.delete(id);
  }
};
