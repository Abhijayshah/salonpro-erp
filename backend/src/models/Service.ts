import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  salonId: mongoose.Types.ObjectId;
  categoryId?: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  duration: number; // in minutes
  price: number;
  taxRate: number; // percentage
  staffCommission: number; // percentage
  isActive: boolean;
}

const ServiceSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category' }, // Optional grouping
  name: { type: String, required: true },
  description: String,
  duration: { type: Number, required: true, default: 30 },
  price: { type: Number, required: true },
  taxRate: { type: Number, default: 0 },
  staffCommission: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IService>('Service', ServiceSchema);
