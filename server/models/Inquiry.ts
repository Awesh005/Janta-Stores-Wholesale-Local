
import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  message: { type: String, required: true },
  productInterest: { type: String, default: 'General Inquiry' },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'resolved'], 
    default: 'new' 
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
