import prisma from '../../prisma';

export const noticesRepository = {
  create: async (data: any) => {
    return await prisma.notice.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.notice.findMany();
  },
  findById: async (id: string) => {
    return await prisma.notice.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.notice.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.notice.delete({ where: { id } });
  }
};
