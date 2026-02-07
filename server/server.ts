import app from './app';
import mongoose from 'mongoose';

const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/decoration_app';

const startServer = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB at', MONGODB_URI);

    app.listen(PORT, () => {
      console.log('==============================================');
      console.log(`Server running on http://localhost:${PORT}`);
      console.log('==============================================');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1); // ✅ works without importing process
  }
};

startServer();
