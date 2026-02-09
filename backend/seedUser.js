require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');

const run = async () => {
  try {
    await connectDB();

    const email = 'admin@example.com';

    // check if already exists
    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`⚠️ User already exists: ${email}`);
      console.log(`You can login with this user.`);
      process.exit(0);
    }

    // create admin user
    const user = await User.create({
      name: 'Admin User',
      email,
      password: 'Admin@123', // bcrypt will hash via pre-save hook
      shopName: 'My Simple Shop'
    });

    console.log('✅ Admin user created successfully!');
    console.log('📩 Login Credentials:');
    console.log('Email:', user.email);
    console.log('Password: Admin@123');
    console.log('\nNow try logging in through the UI.');

    process.exit(0);
  } catch (err) {
    console.error('❌ Error creating seed user:', err.message);
    process.exit(1);
  }
};

run();
