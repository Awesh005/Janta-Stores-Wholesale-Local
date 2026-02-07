
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export const rateLimiter = (options: { windowMs: number; max: number; message: string }) => {
  return (req: any, res: any, next: any) => {
    const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const now = Date.now();
    const windowStart = now - options.windowMs;

    let record = rateLimitStore.get(ip);

    if (!record || record.resetTime < now) {
      record = { count: 1, resetTime: now + options.windowMs };
    } else {
      record.count++;
    }

    rateLimitStore.set(ip, record);

    // Set standard headers
    res.setHeader('X-RateLimit-Limit', options.max);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, options.max - record.count));

    if (record.count > options.max) {
      return res.status(429).json({
        success: false,
        message: options.message || 'Too many requests, please try again later.'
      });
    }

    next();
  };
};

// Specialized limiter for auth routes
export const authLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: 'Too many login attempts. Please try again after 15 minutes.'
});

// General API limiter
export const apiLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'API rate limit exceeded.'
});
