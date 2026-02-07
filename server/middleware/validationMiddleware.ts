
export const validateInquiry = (req: any, res: any, next: any) => {
  const { customerName, phone, message } = req.body;
  
  if (!customerName || customerName.trim().length < 2) {
    return res.status(400).json({ success: false, message: 'Valid name is required' });
  }
  
  const phoneRegex = /^[0-9\s+()-]{10,20}$/;
  if (!phone || !phoneRegex.test(phone)) {
    return res.status(400).json({ success: false, message: 'Valid phone number is required' });
  }
  
  if (!message || message.trim().length < 5) {
    return res.status(400).json({ success: false, message: 'Requirement description is too short' });
  }
  
  next();
};

export const validateProduct = (req: any, res: any, next: any) => {
  const { name, category, priceRange, image } = req.body;
  
  if (!name || !category || !priceRange || !image) {
    return res.status(400).json({ success: false, message: 'All mandatory product fields must be filled' });
  }
  
  next();
};

export const validateAuth = (req: any, res: any, next: any) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Credentials are required' });
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Valid email is required' });
  }
  
  next();
};
