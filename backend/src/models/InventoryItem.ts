import mongoose, { Schema, Document } from 'mongoose';

export interface IInventoryItem extends Document {
  salonId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId; // Null means central inventory
  name: string;
  sku: string;
  barcode?: string;
  category: string;
  brand?: string;
  quantity: number;
  minThreshold: number;
  unitPrice: number;
  sellingPrice: number;
  vendorId?: mongoose.Types.ObjectId;
  expiryDate?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const InventoryItemSchema: Schema = new Schema({
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon', required: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch' },
  name: { type: String, required: true },
  sku: { type: String, required: true },
  barcode: { type: String },
  category: { type: String, required: true },
  brand: { type: String },
  quantity: { type: Number, required: true, default: 0 },
  minThreshold: { type: Number, required: true, default: 5 },
  unitPrice: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor' },
  expiryDate: { type: Date },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IInventoryItem>('InventoryItem', InventoryItemSchema);
