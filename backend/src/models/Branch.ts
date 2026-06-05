import mongoose, { Schema, Document } from 'mongoose';

export interface IBranch extends Document {
  salonId: mongoose.Types.ObjectId;
  name: string;
  address: {
    street?: string;
    city: string;
    state?: string;
    country: string;
    zipCode?: string;
  };
  contactNumber: string;
  email?: string;
  managerId?: mongoose.Types.ObjectId;
  operatingHours: {
    day: string;
    open: string;
    close: string;
    isClosed: boolean;
  }[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BranchSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  name: { type: String, required: true },
  address: {
    street: String,
    city: { type: String, required: true },
    state: String,
    country: { type: String, required: true },
    zipCode: String
  },
  contactNumber: { type: String, required: true },
  email: String,
  managerId: { type: Schema.Types.ObjectId, ref: 'User' },
  operatingHours: [{
    day: { type: String, required: true },
    open: { type: String, default: '09:00' },
    close: { type: String, default: '21:00' },
    isClosed: { type: Boolean, default: false }
  }],
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IBranch>('Branch', BranchSchema);
