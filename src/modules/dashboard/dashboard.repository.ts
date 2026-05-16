import prisma from '../../prisma';

export const dashboardRepository = {
  getStats: async () => {
    const [totalStudents, totalTeachers, totalNotices, totalAdmissions] = await Promise.all([
      prisma.student.count(),
      prisma.teacher.count(),
      prisma.notice.count(),
      prisma.admission.count()
    ]);
    return { totalStudents, totalTeachers, totalNotices, totalAdmissions };
  }
};
