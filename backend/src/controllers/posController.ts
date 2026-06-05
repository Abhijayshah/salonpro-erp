import { Request, Response } from 'express';
import Order, { OrderStatus } from '../models/Order';
import { AuthRequest } from '../middlewares/authMiddleware';

const generateInvoiceNumber = () => {
  return `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
};

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { branchId, customerId, items, paymentMethod, splitPayments, notes } = req.body;

    let subTotal = 0;
    let totalDiscount = 0;
    let totalTax = 0;

    items.forEach((item: any) => {
      subTotal += item.price * item.quantity;
      totalDiscount += item.discount || 0;
      totalTax += item.tax || 0;
      item.total = (item.price * item.quantity) - (item.discount || 0) + (item.tax || 0);
    });

    const grandTotal = subTotal - totalDiscount + totalTax;

    const newOrder = new Order({
      salonId: req.user.salonId,
      branchId,
      customerId,
      cashierId: req.user._id,
      items,
      subTotal,
      totalDiscount,
      totalTax,
      grandTotal,
      status: OrderStatus.COMPLETED, // Mark as completed for now, assuming immediate POS checkout
      paymentMethod,
      splitPayments,
      notes,
      invoiceNumber: generateInvoiceNumber()
    });

    await newOrder.save();

    res.status(201).json({ message: 'Order processed successfully', order: newOrder });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const orders = await Order.find({ salonId: req.user.salonId })
      .populate('customerId', 'name mobile')
      .populate('cashierId', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
