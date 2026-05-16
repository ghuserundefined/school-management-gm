import prisma from '../../prisma';

export const contactsRepository = {
  create: async (data: any) => {
    return await prisma.contactMessage.create({ data });
  },
  findAll: async (query: any) => {
    return await prisma.contactMessage.findMany();
  },
  findById: async (id: string) => {
    return await prisma.contactMessage.findUnique({ where: { id } });
  },
  update: async (id: string, data: any) => {
    return await prisma.contactMessage.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.contactMessage.delete({ where: { id } });
  }
};
