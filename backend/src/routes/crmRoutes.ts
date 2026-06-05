import { Router } from 'express';
import { protect, authorize } from '../middlewares/authMiddleware';
import { UserRole } from '../models/User';
import {
  getCustomers,
  createCustomer,
  getInventory,
  createInventoryItem,
  getPayrolls
} from '../controllers/crmController';

const router = Router();

// CRM & Inventory require STAFF or higher
router.use(protect);
router.use(authorize(UserRole.SALON_OWNER, UserRole.MANAGER, UserRole.STAFF));

// Customers
router.get('/customers', getCustomers);
router.post('/customers', createCustomer);

// Inventory
router.get('/inventory', getInventory);
router.post('/inventory', authorize(UserRole.SALON_OWNER, UserRole.MANAGER), createInventoryItem);

// Payroll (Owner & Manager only)
router.get('/payroll', authorize(UserRole.SALON_OWNER, UserRole.MANAGER), getPayrolls);

export default router;
