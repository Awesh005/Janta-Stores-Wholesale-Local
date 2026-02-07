
import Inquiry from '../models/Inquiry';
import { logActivity } from '../utils/logger';

export const createInquiry = async (req: any, res: any) => {
  try {
    const newInquiry = new Inquiry(req.body);
    await newInquiry.save();
    
    await logActivity({
      action: 'INQUIRY_RECEIVED',
      details: `New inquiry from ${newInquiry.customerName} for ${newInquiry.productInterest}`,
      entityId: newInquiry._id,
      entityType: 'INQUIRY'
    });

    res.status(201).json({ success: true, data: newInquiry });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const getInquiries = async (req: any, res: any) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: inquiries });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateInquiryStatus = async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    // Cast Inquiry to any to avoid complex Mongoose overload typing issues in this environment
    const inquiry: any = await (Inquiry as any).findByIdAndUpdate(id, { status }, { new: true });
    
    if (!inquiry) return res.status(404).json({ success: false, error: 'Inquiry not found' });

    await logActivity({
      userId: req.user?._id,
      userName: req.user?.name,
      action: 'INQUIRY_STATUS_UPDATE',
      details: `Updated status for ${inquiry.customerName} to ${status}`,
      entityId: inquiry._id,
      entityType: 'INQUIRY'
    });

    res.status(200).json({ success: true, data: inquiry });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const deleteInquiry = async (req: any, res: any) => {
  try {
    const { id } = req.params;
    // Cast Inquiry to any to avoid "This expression is not callable" union type errors
    const inquiry = await (Inquiry as any).findByIdAndDelete(id);
    
    if (!inquiry) return res.status(404).json({ success: false, error: 'Inquiry not found' });

    await logActivity({
      userId: req.user?._id,
      userName: req.user?.name,
      action: 'INQUIRY_DELETED',
      details: `Deleted inquiry record for ${inquiry.customerName}`,
      entityId: id,
      entityType: 'INQUIRY'
    });

    res.status(200).json({ success: true, message: 'Inquiry removed' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};
