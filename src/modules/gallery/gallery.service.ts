import { galleryRepository } from './gallery.repository';
import { ApiError } from '../../utils/ApiError';

export const galleryService = {
  create: async (data: any) => {
    return await galleryRepository.create(data);
  },
  getAll: async (query: any) => {
    return await galleryRepository.findAll(query);
  },
  getById: async (id: string) => {
    const record = await galleryRepository.findById(id);
    if (!record) throw new ApiError(404, 'Gallery not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await galleryService.getById(id);
    return await galleryRepository.update(id, data);
  },
  delete: async (id: string) => {
    await galleryService.getById(id);
    return await galleryRepository.delete(id);
  }
};
