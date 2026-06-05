import { Request, Response } from 'express';
import Customer from '../models/Customer';
import InventoryItem from '../models/InventoryItem';
import Payroll from '../models/Payroll';
import { AuthRequest } from '../middlewares/authMiddleware';

// CRM - Customers
export const getCustomers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const customers = await Customer.find({ salonId: req.user.salonId }).sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createCustomer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const customerData = { ...req.body, salonId: req.user.salonId };
    const customer = new Customer(customerData);
    await customer.save();
    res.status(201).json({ message: 'Customer created successfully', customer });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Inventory
export const getInventory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const inventory = await InventoryItem.find({ salonId: req.user.salonId }).populate('branchId', 'name');
    res.status(200).json(inventory);
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createInventoryItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const itemData = { ...req.body, salonId: req.user.salonId };
    const item = new InventoryItem(itemData);
    await item.save();
    res.status(201).json({ message: 'Inventory item created successfully', item });
  } catch (error) {
    console.error('Error creating inventory item:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Payroll
export const getPayrolls = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const payrolls = await Payroll.find({ salonId: req.user.salonId }).populate('staffId', 'name email');
    res.status(200).json(payrolls);
  } catch (error) {
    console.error('Error fetching payrolls:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
