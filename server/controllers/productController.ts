
import Product from '../models/Product';
import { logActivity } from '../utils/logger';

export const getProducts = async (req: any, res: any) => {
  try {
    const { category, search } = req.query;
    let query: any = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(query).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: products });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getProductById = async (req: any, res: any) => {
  try {
    // Cast Product to any to avoid callable union type errors
    const product = await (Product as any).findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
    res.status(200).json({ success: true, data: product });
  } catch (error: any) {
    res.status(404).json({ success: false, error: 'Invalid Product ID' });
  }
};

export const createProduct = async (req: any, res: any) => {
  try {
    const product = new Product(req.body);
    await product.save();
    
    await logActivity({
      userId: req.user?._id,
      userName: req.user?.name,
      action: 'PRODUCT_CREATED',
      details: `Added new product: ${product.name}`,
      entityId: product._id,
      entityType: 'PRODUCT'
    });

    res.status(201).json({ success: true, data: product });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const updateProduct = async (req: any, res: any) => {
  try {
    // Cast Product to any to avoid complex overload typing issues
    const product: any = await (Product as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });

    await logActivity({
      userId: req.user?._id,
      userName: req.user?.name,
      action: 'PRODUCT_UPDATED',
      details: `Updated product: ${product.name}`,
      entityId: product._id,
      entityType: 'PRODUCT'
    });

    res.status(200).json({ success: true, data: product });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const deleteProduct = async (req: any, res: any) => {
  try {
    // Cast Product to any to avoid "This expression is not callable" union type errors
    const product = await (Product as any).findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });

    await logActivity({
      userId: req.user?._id,
      userName: req.user?.name,
      action: 'PRODUCT_DELETED',
      details: `Deleted product: ${product.name}`,
      entityId: req.params.id,
      entityType: 'PRODUCT'
    });

    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};
