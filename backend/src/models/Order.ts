import mongoose, { Schema, Document } from 'mongoose';

export enum OrderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  UPI = 'UPI',
  WALLET = 'WALLET',
  SPLIT = 'SPLIT'
}

export interface IOrderItem {
  itemType: 'SERVICE' | 'PRODUCT';
  itemId: mongoose.Types.ObjectId;
  name: string;
  quantity: number;
  price: number;
  discount: number;
  tax: number;
  total: number;
  staffId?: mongoose.Types.ObjectId; // Stylist who performed the service
}

export interface IOrder extends Document {
  salonId: mongoose.Types.ObjectId;
  branchId: mongoose.Types.ObjectId;
  customerId?: mongoose.Types.ObjectId;
  cashierId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  subTotal: number;
  totalDiscount: number;
  totalTax: number;
  grandTotal: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  splitPayments?: {
    method: PaymentMethod;
    amount: number;
  }[];
  notes?: string;
  invoiceNumber: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema({
  itemType: { type: String, enum: ['SERVICE', 'PRODUCT'], required: true },
  itemId: { type: Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  total: { type: Number, required: true },
  staffId: { type: Schema.Types.ObjectId, ref: 'User' }
}, { _id: false });

const OrderSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true },
  customerId: { type: Schema.Types.ObjectId, ref: 'User' },
  cashierId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [OrderItemSchema],
  subTotal: { type: Number, required: true },
  totalDiscount: { type: Number, default: 0 },
  totalTax: { type: Number, default: 0 },
  grandTotal: { type: Number, required: true },
  status: { type: String, enum: Object.values(OrderStatus), default: OrderStatus.PENDING },
  paymentMethod: { type: String, enum: Object.values(PaymentMethod), required: true },
  splitPayments: [{
    method: { type: String, enum: Object.values(PaymentMethod) },
    amount: { type: Number }
  }],
  notes: String,
  invoiceNumber: { type: String, required: true, unique: true }
}, {
  timestamps: true
});

export default mongoose.model<IOrder>('Order', OrderSchema);
