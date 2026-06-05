import mongoose, { Schema, Document } from 'mongoose';

export interface IActivityLog extends Document {
  userId: mongoose.Types.ObjectId;
  salonId?: mongoose.Types.ObjectId;
  action: string;
  entityType: string;
  entityId?: mongoose.Types.ObjectId;
  details: string;
  ipAddress?: string;
  createdAt: Date;
}

const ActivityLogSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  salonId: { type: Schema.Types.ObjectId, ref: 'Salon' },
  action: { type: String, required: true },
  entityType: { type: String, required: true },
  entityId: { type: Schema.Types.ObjectId },
  details: { type: String, required: true },
  ipAddress: { type: String }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

export default mongoose.model<IActivityLog>('ActivityLog', ActivityLogSchema);
