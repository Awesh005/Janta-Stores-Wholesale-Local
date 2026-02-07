
import ActivityLog from '../models/ActivityLog';

export const logActivity = async (params: {
  userId?: string;
  userName?: string;
  action: string;
  details: string;
  entityId?: string;
  entityType: 'PRODUCT' | 'INQUIRY' | 'SECURITY' | 'SYSTEM' | 'AUTH';
}) => {
  try {
    const log = new ActivityLog({
      userId: params.userId,
      userName: params.userName || 'System',
      action: params.action,
      details: params.details,
      entityId: params.entityId,
      entityType: params.entityType
    });
    await log.save();
  } catch (error) {
    console.error('Failed to log activity:', error);
  }
};
