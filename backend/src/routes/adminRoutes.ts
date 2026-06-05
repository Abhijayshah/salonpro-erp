import { Router } from 'express';
import { protect, authorize } from '../middlewares/authMiddleware';
import { UserRole } from '../models/User';
import {
  getDashboardStats,
  getSalons,
  updateSalonStatus,
  updateSalonFeatures,
  updateSalonSubscription,
  getInvoices,
  getTickets
} from '../controllers/adminController';

const router = Router();

// All routes require SUPER_ADMIN role
router.use(protect);
router.use(authorize(UserRole.SUPER_ADMIN, UserRole.FINANCE_ADMIN, UserRole.SUPPORT_ADMIN));

router.get('/dashboard', getDashboardStats);
router.get('/salons', getSalons);
router.patch('/salons/:salonId/status', authorize(UserRole.SUPER_ADMIN), updateSalonStatus);
router.patch('/salons/:salonId/features', authorize(UserRole.SUPER_ADMIN), updateSalonFeatures);
router.patch('/salons/:salonId/subscription', authorize(UserRole.SUPER_ADMIN, UserRole.FINANCE_ADMIN), updateSalonSubscription);

router.get('/invoices', authorize(UserRole.SUPER_ADMIN, UserRole.FINANCE_ADMIN), getInvoices);
router.get('/tickets', authorize(UserRole.SUPER_ADMIN, UserRole.SUPPORT_ADMIN), getTickets);

export default router;
