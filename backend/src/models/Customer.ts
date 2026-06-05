import mongoose, { Schema, Document } from 'mongoose';

export enum MembershipTier {
  REGULAR = 'REGULAR',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
  VIP = 'VIP'
}

export interface ICustomer extends Document {
  salonId: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId; // If they have a registered account
  name: string;
  mobile: string;
  email?: string;
  gender?: string;
  birthday?: Date;
  anniversary?: Date;
  membershipTier: MembershipTier;
  loyaltyPoints: number;
  totalSpent: number;
  lastVisit?: Date;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String },
  gender: { type: String },
  birthday: { type: Date },
  anniversary: { type: Date },
  membershipTier: { type: String, enum: Object.values(MembershipTier), default: MembershipTier.REGULAR },
  loyaltyPoints: { type: Number, default: 0 },
  totalSpent: { type: Number, default: 0 },
  lastVisit: { type: Date },
  notes: { type: String },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<ICustomer>('Customer', CustomerSchema);
