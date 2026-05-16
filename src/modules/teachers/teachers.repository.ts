import prisma from '../../prisma';

export const teachersRepository = {
  create: async (data: any) => {
    return await prisma.teacher.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.teacher.findMany();
  },
  findById: async (id: string) => {
    return await prisma.teacher.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.teacher.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.teacher.delete({ where: { id } });
  }
};
