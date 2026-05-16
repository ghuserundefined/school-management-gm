import prisma from '../../prisma';
import { Prisma } from '@prisma/client';

export const staffRepository = {
  create: async (data: Prisma.StaffCreateInput) => {
    return await prisma.staff.create({ data });
  },
  findAll: async (filters: any, options: any) => {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.StaffWhereInput = {};
    if (filters.search) {
      where.OR = [
        { staffName: { contains: filters.search, mode: 'insensitive' } },
        { mobileNumber: { contains: filters.search, mode: 'insensitive' } },
        { emailAddress: { contains: filters.search, mode: 'insensitive' } }
      ];
    }
    if (filters.type) where.type = filters.type;
    if (filters.status) where.status = filters.status;

    const [data, total] = await Promise.all([
      prisma.staff.findMany({
        where,
        skip: Number(skip),
        take: Number(limit),
        orderBy: { [sortBy]: sortOrder }
      }),
      prisma.staff.count({ where })
    ]);

    return {
      data,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    };
  },
  findById: async (id: string) => {
    return await prisma.staff.findUnique({ where: { id } });
  },
  update: async (id: string, data: Prisma.StaffUpdateInput) => {
    return await prisma.staff.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.staff.delete({ where: { id } });
  }
};
