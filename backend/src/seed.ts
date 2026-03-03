import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/user';
import bcrypt from 'bcryptjs';

dotenv.config();

async function run() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecom_db';
  await mongoose.connect(MONGO_URI);
  const exists = await User.findOne({ email: 'admin@example.com' });
  if (!exists) {
    const hash = await bcrypt.hash('password', 10);
    await User.create({ email: 'admin@example.com', passwordHash: hash, role: 'admin', name: 'Administrator' });
    console.log('admin user created');
  } else {
    console.log('admin already exists');
  }
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });