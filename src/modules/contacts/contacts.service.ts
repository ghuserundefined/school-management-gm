import { contactsRepository } from './contacts.repository';
import { ApiError } from '../../utils/ApiError';

export const contactsService = {
  create: async (data: any) => {
    return await contactsRepository.create(data);
  },
  getAll: async (query: any) => {
    return await contactsRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await contactsRepository.findById(id);
    if (!record) throw new ApiError(404, 'Contacts not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await contactsService.getById(id);
    return await contactsRepository.update(id, data);
  },
  delete: async (id: string) => {
    await contactsService.getById(id);
    return await contactsRepository.delete(id);
  }
};
