import { Request, Response } from 'express';
import Salon, { SubscriptionPlan } from '../models/Salon';
import User, { UserRole } from '../models/User';
import Invoice, { InvoiceStatus } from '../models/Invoice';
import Ticket from '../models/Ticket';

export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const totalSalons = await Salon.countDocuments();
    const activeSalons = await Salon.countDocuments({ isActive: true });
    const trialSalons = await Salon.countDocuments({ 'subscription.plan': SubscriptionPlan.TRIAL });
    const expiredSalons = await Salon.countDocuments({ 'subscription.endDate': { $lt: new Date() } });

    const totalUsers = await User.countDocuments();
    const totalStaff = await User.countDocuments({ role: { $in: [UserRole.MANAGER, UserRole.STAFF] } });
    const totalCustomers = await User.countDocuments({ role: UserRole.CUSTOMER });

    const invoices = await Invoice.find({ status: InvoiceStatus.PAID });
    const totalRevenue = invoices.reduce((acc, curr) => acc + curr.totalAmount, 0);

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const monthlyInvoices = await Invoice.find({ status: InvoiceStatus.PAID, paidAt: { $gte: startOfMonth } });
    const monthlyRevenue = monthlyInvoices.reduce((acc, curr) => acc + curr.totalAmount, 0);

    res.status(200).json({
      salons: { total: totalSalons, active: activeSalons, trial: trialSalons, expired: expiredSalons },
      users: { total: totalUsers, staff: totalStaff, customers: totalCustomers },
      revenue: { total: totalRevenue, monthly: monthlyRevenue }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getSalons = async (req: Request, res: Response): Promise<void> => {
  try {
    const salons = await Salon.find().populate('ownerId', 'name email mobile');
    res.status(200).json(salons);
  } catch (error) {
    console.error('Error fetching salons:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateSalonStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { salonId } = req.params;
    const { isActive } = req.body;

    const salon = await Salon.findByIdAndUpdate(salonId, { isActive }, { new: true });
    if (!salon) {
      res.status(404).json({ message: 'Salon not found' });
      return;
    }

    res.status(200).json({ message: 'Salon status updated successfully', salon });
  } catch (error) {
    console.error('Error updating salon status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateSalonFeatures = async (req: Request, res: Response): Promise<void> => {
  try {
    const { salonId } = req.params;
    const features = req.body;

    const salon = await Salon.findByIdAndUpdate(salonId, { $set: { features } }, { new: true });
    if (!salon) {
      res.status(404).json({ message: 'Salon not found' });
      return;
    }

    res.status(200).json({ message: 'Salon features updated successfully', salon });
  } catch (error) {
    console.error('Error updating salon features:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateSalonSubscription = async (req: Request, res: Response): Promise<void> => {
  try {
    const { salonId } = req.params;
    const { plan, endDate } = req.body;

    const salon = await Salon.findByIdAndUpdate(salonId, { 
      $set: { 
        'subscription.plan': plan,
        'subscription.endDate': new Date(endDate)
      } 
    }, { new: true });

    if (!salon) {
      res.status(404).json({ message: 'Salon not found' });
      return;
    }

    res.status(200).json({ message: 'Salon subscription updated successfully', salon });
  } catch (error) {
    console.error('Error updating salon subscription:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getInvoices = async (req: Request, res: Response): Promise<void> => {
  try {
    const invoices = await Invoice.find().populate('salonId', 'name email');
    res.status(200).json(invoices);
  } catch (error) {
    console.error('Error fetching invoices:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getTickets = async (req: Request, res: Response): Promise<void> => {
  try {
    const tickets = await Ticket.find()
      .populate('salonId', 'name')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
