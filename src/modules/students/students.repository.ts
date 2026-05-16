import prisma from '../../prisma';
import { Prisma } from '@prisma/client';

export const studentsRepository = {
  create: async (data: Prisma.StudentCreateInput) => {
    return await prisma.student.create({ data });
  },
  findAll: async (filters: any, options: any) => {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;

    const where: Prisma.StudentWhereInput = {};
    if (filters.search) {
      where.OR = [
        { studentName: { contains: filters.search, mode: 'insensitive' } },
        { registrationNumber: { contains: filters.search, mode: 'insensitive' } }
      ];
    }
    if (filters.status) where.status = filters.status;

    const [data, total] = await Promise.all([
      prisma.student.findMany({
        where,
        skip: Number(skip),
        take: Number(limit),
        orderBy: { [sortBy]: sortOrder }
      }),
      prisma.student.count({ where })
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
    return await prisma.student.findUnique({ where: { id } });
  },
  update: async (id: string, data: Prisma.StudentUpdateInput) => {
    return await prisma.student.update({ where: { id }, data });
  },
  delete: async (id: string) => {
    return await prisma.student.delete({ where: { id } });
  }
};
