import prisma from '../../prisma';

export const galleryRepository = {
  create: async (data: any) => {
    return await prisma.gallery.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.gallery.findMany();
  },
  findById: async (id: string) => {
    return await prisma.gallery.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.gallery.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.gallery.delete({ where: { id } });
  }
};
