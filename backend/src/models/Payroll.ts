import mongoose, { Schema, Document } from 'mongoose';

export enum PayrollStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  PAID = 'PAID'
}

export interface IPayroll extends Document {
  salonId: mongoose.Types.ObjectId;
  staffId: mongoose.Types.ObjectId;
  periodStart: Date;
  periodEnd: Date;
  baseSalary: number;
  commission: number;
  bonus: number;
  deductions: number;
  netPay: number;
  status: PayrollStatus;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PayrollSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  staffId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  periodStart: { type: Date, required: true },
  periodEnd: { type: Date, required: true },
  baseSalary: { type: Number, required: true, default: 0 },
  commission: { type: Number, required: true, default: 0 },
  bonus: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  netPay: { type: Number, required: true },
  status: { type: String, enum: Object.values(PayrollStatus), default: PayrollStatus.PENDING },
  paidAt: { type: Date }
}, {
  timestamps: true
});

export default mongoose.model<IPayroll>('Payroll', PayrollSchema);
