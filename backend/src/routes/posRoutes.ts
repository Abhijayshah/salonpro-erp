import { Router } from 'express';
import { protect, authorize } from '../middlewares/authMiddleware';
import { UserRole } from '../models/User';
import { createOrder, getOrders } from '../controllers/posController';

const router = Router();

// POS operations require staff or higher roles
router.use(protect);
router.use(authorize(UserRole.SALON_OWNER, UserRole.MANAGER, UserRole.STAFF));

router.post('/orders', createOrder);
router.get('/orders', getOrders);

export default router;
