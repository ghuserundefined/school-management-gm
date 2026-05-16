import prisma from '../../prisma';

export const eventsRepository = {
  create: async (data: any) => {
    return await prisma.event.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.event.findMany();
  },
  findById: async (id: string) => {
    return await prisma.event.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.event.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.event.delete({ where: { id } });
  }
};
