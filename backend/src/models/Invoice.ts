import mongoose, { Schema, Document } from 'mongoose';

export enum InvoiceStatus {
  PAID = 'PAID',
  UNPAID = 'UNPAID',
  REFUNDED = 'REFUNDED',
  FAILED = 'FAILED'
}

export interface IInvoice extends Document {
  salonId: mongoose.Types.ObjectId;
  invoiceNumber: string;
  amount: number;
  gstAmount: number;
  totalAmount: number;
  status: InvoiceStatus;
  plan: string;
  paymentMethod: string;
  transactionId?: string;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const InvoiceSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  invoiceNumber: { type: String, required: true, unique: true },
  amount: { type: Number, required: true },
  gstAmount: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: Object.values(InvoiceStatus), default: InvoiceStatus.UNPAID },
  plan: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  transactionId: { type: String },
  paidAt: { type: Date }
}, {
  timestamps: true
});

export default mongoose.model<IInvoice>('Invoice', InvoiceSchema);
