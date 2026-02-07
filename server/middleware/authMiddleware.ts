
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const protect = async (req: any, res: any, next: any) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      
      const secret = process.env.JWT_SECRET;
      if (!secret) {
        console.error("FATAL: JWT_SECRET not configured in environment");
        return res.status(500).json({ success: false, message: "Security configuration error" });
      }

      const decoded: any = jwt.verify(token, secret);
      
      // Ensure the user still exists in the DB - Cast User as any to fix callable union type error
      const user = await (User as any).findById(decoded.id).select('-password');
      if (!user) {
        return res.status(401).json({ success: false, message: 'User associated with this token no longer exists' });
      }

      req.user = user;
      next();
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ success: false, message: 'Session expired, please login again' });
      }
      res.status(401).json({ success: false, message: 'Invalid authentication token' });
    }
  }

  if (!token) {
    res.status(401).json({ success: false, message: 'Authentication required' });
  }
};

export const admin = (req: any, res: any, next: any) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Access denied: Admin privileges required' });
  }
};
