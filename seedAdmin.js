const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./backend/models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const adminExists = await User.findOne({ email: 'admin@system.com' });
    if (adminExists) {
      console.log('Admin already exists');
      process.exit();
    }

    await User.create({
      name: 'System Admin',
      email: 'admin@system.com',
      password: 'adminPassword123', // You should change this after login
      role: 'admin',
      shopName: 'Platform Admin'
    });

    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@system.com');
    console.log('Password: adminPassword123');
    process.exit();
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
