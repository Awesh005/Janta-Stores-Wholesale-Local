
import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  priceRange: { type: String, required: true },
  image: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  specs: [{ type: String }],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
