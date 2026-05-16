import { Router } from 'express';
import authRoutes from '../modules/auth/auth.route';
import studentRoutes from '../modules/students/students.route';
import teacherRoutes from '../modules/teachers/teachers.route';
import noticeRoutes from '../modules/notices/notices.route';
import eventRoutes from '../modules/events/events.route';
import galleryRoutes from '../modules/gallery/gallery.route';
import admissionRoutes from '../modules/admissions/admissions.route';
import contactRoutes from '../modules/contacts/contacts.route';
import dashboardRoutes from '../modules/dashboard/dashboard.route';
import userRoutes from '../modules/users/users.route';
import staffRoutes from '../modules/staff/staff.route';

const router = Router();

const defaultRoutes = [
  { path: '/auth', route: authRoutes },
  { path: '/users', route: userRoutes },
  { path: '/students', route: studentRoutes },
  { path: '/teachers', route: teacherRoutes },
  { path: '/notices', route: noticeRoutes },
  { path: '/events', route: eventRoutes },
  { path: '/gallery', route: galleryRoutes },
  { path: '/admissions', route: admissionRoutes },
  { path: '/contacts', route: contactRoutes },
  { path: '/dashboard', route: dashboardRoutes },
  { path: '/staff', route: staffRoutes }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
