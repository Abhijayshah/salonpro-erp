import { Router } from 'express';
import { protect, authorize } from '../middlewares/authMiddleware';
import { UserRole } from '../models/User';
import {
  getSalonProfile,
  updateSalonProfile,
  getBranches,
  createBranch,
  getStaff,
  addStaff
} from '../controllers/ownerController';

const router = Router();

// Require authentication and appropriate roles for all owner routes
router.use(protect);
router.use(authorize(UserRole.SALON_OWNER, UserRole.MANAGER));

// Business Profile
router.get('/profile', getSalonProfile);
router.put('/profile', authorize(UserRole.SALON_OWNER), updateSalonProfile);

// Branches
router.get('/branches', getBranches);
router.post('/branches', authorize(UserRole.SALON_OWNER), createBranch);

// Staff
router.get('/staff', getStaff);
router.post('/staff', authorize(UserRole.SALON_OWNER), addStaff);

export default router;
