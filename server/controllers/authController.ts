
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { logActivity } from '../utils/logger';

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

export const login = async (req: any, res: any) => {
  const { email, password } = req.body;

  try {
    // Cast User to any to avoid incorrect Query property resolution in this environment
    const user = await (User as any).findOne({ email });

    if (user && (await user.comparePassword(password))) {
      const token = generateToken(user._id);
      
      await logActivity({
        userId: user._id,
        userName: user.name,
        action: 'LOGIN',
        details: 'Admin logged into the dashboard',
        entityType: 'AUTH'
      });

      res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          token: token,
        },
      });
    } else {
      res.status(401).json({ success: false, error: 'Invalid email or password' });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const logout = async (req: any, res: any) => {
  try {
    if (req.user) {
      await logActivity({
        userId: req.user._id,
        userName: req.user.name,
        action: 'LOGOUT',
        details: 'User logged out',
        entityType: 'AUTH'
      });
    }
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getProfile = async (req: any, res: any) => {
  // Cast User to any to avoid callable union type errors
  const user = await (User as any).findById(req.user._id);
  if (user) {
    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } else {
    res.status(404).json({ success: false, error: 'User not found' });
  }
};
