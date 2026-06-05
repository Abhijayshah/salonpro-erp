import mongoose, { Schema, Document } from 'mongoose';

export enum SubscriptionPlan {
  TRIAL = 'TRIAL',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  YEARLY = 'YEARLY',
  LIFETIME = 'LIFETIME'
}

export interface ISalon extends Document {
  name: string;
  ownerId: mongoose.Types.ObjectId;
  email: string;
  mobile: string;
  address?: {
    street?: string;
    city: string;
    state?: string;
    country: string;
    zipCode?: string;
  };
  subscription: {
    plan: SubscriptionPlan;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
  };
  settings: {
    currency: string;
    timezone: string;
  };
  features: {
    pos: boolean;
    crm: boolean;
    payroll: boolean;
    inventory: boolean;
    marketing: boolean;
    mobileApp: boolean;
    whatsapp: boolean;
  };
  whiteLabel?: {
    customDomain?: string;
    logoUrl?: string;
    primaryColor?: string;
    appName?: string;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SalonSchema: Schema = new Schema({
  name: { type: String, required: true },
  ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  email: { type: String, required: true },
  mobile: { type: String, required: true },
  address: {
    street: String,
    city: { type: String, required: true },
    state: String,
    country: { type: String, required: true },
    zipCode: String
  },
  subscription: {
    plan: { type: String, enum: Object.values(SubscriptionPlan), default: SubscriptionPlan.TRIAL },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) }, // 14 days trial
    whiteLabel: {
    customDomain: { type: String },
    logoUrl: { type: String },
    primaryColor: { type: String, default: '#4f46e5' }, // Default Indigo-600
    appName: { type: String }
  },
  isActive: { type: Boolean, default: true }
  },
  settings: {
    currency: { type: String, default: 'USD' },
    timezone: { type: String, default: 'UTC' }
  },
  features: {
    pos: { type: Boolean, default: true },
    crm: { type: Boolean, default: true },
    payroll: { type: Boolean, default: false },
    inventory: { type: Boolean, default: true },
    marketing: { type: Boolean, default: false },
    mobileApp: { type: Boolean, default: false },
    whatsapp: { type: Boolean, default: false }
  },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<ISalon>('Salon', SalonSchema);
