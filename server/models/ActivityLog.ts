
import mongoose from 'mongoose';

const ActivityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: { type: String, default: 'System' },
  action: { type: String, required: true },
  details: { type: String, required: true },
  entityId: { type: String },
  entityType: { 
    type: String, 
    enum: ['PRODUCT', 'INQUIRY', 'SECURITY', 'SYSTEM', 'AUTH'],
    required: true 
  },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.models.ActivityLog || mongoose.model('ActivityLog', ActivityLogSchema);
