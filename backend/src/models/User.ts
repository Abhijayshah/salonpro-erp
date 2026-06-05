import mongoose, { Schema, Document } from 'mongoose';

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  FINANCE_ADMIN = 'FINANCE_ADMIN',
  SUPPORT_ADMIN = 'SUPPORT_ADMIN',
  TECHNICAL_ADMIN = 'TECHNICAL_ADMIN',
  SALON_OWNER = 'SALON_OWNER',
  MANAGER = 'MANAGER',
  STAFF = 'STAFF',
  CUSTOMER = 'CUSTOMER'
}

export interface IUser extends Document {
  name: string;
  email: string;
  mobile: string;
  password?: string;
  role: UserRole;
  salonId?: mongoose.Types.ObjectId;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  googleId?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true, unique: true },
  password: { type: String },
  role: { type: String, enum: Object.values(UserRole), default: UserRole.SALON_OWNER },
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon' },
  isEmailVerified: { type: Boolean, default: false },
  isMobileVerified: { type: Boolean, default: false },
  googleId: { type: String },
  avatar: { type: String },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
