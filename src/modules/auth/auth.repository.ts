import prisma from '../../prisma';

export const authRepository = {
  create: async (data: any) => {
    return await prisma.user.create({ data });
  },
  findByEmail: async (email: string) => {
    return await prisma.user.findUnique({ where: { email } });
  }
};
