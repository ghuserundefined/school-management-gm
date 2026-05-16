import prisma from '../../prisma';

export const admissionsRepository = {
  create: async (data: any) => {
    return await prisma.admission.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.admission.findMany();
  },
  findById: async (id: string) => {
    return await prisma.admission.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.admission.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.admission.delete({ where: { id } });
  }
};
