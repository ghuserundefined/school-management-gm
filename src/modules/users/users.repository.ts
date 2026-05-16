import prisma from '../../prisma';

export const usersRepository = {
  create: async (data: any) => {
    return await prisma.user.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.user.findMany();
  },
  findById: async (id: string) => {
    return await prisma.user.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.user.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.user.delete({ where: { id } });
  }
};
