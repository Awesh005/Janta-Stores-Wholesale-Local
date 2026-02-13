
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js'; // Add .js extension for ESM resolution in ts-node/esm sometimes

// Use a hardcoded string or process env without dotenv for simplicity in this script
const MONGODB_URI = 'mongodb://127.0.0.1:27017/janta-stores';

const seedAdminCount = async () => {
    try {
        console.log('Connecting to MongoDB at', MONGODB_URI);
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB Connected.');

        const adminEmail = 'admin@jantastores.com';
        // @ts-ignore
        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            userExists.password = hashedPassword;
            await userExists.save();
            console.log('Admin user exists. Password reset to "admin123".');
        } else {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            await User.create({
                name: 'Store Owner',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });
            console.log('Admin user created successfully.');
        }

        process.exit();
    } catch (error) {
        console.error('Error seeding admin user:', error);
        process.exit(1);
    }
};

seedAdminCount();
