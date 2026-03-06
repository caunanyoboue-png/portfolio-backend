require('dotenv').config();

const bcrypt = require('bcryptjs');

const { connectDb } = require('../config/db');
const User = require('../models/User');

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required');
  }

  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required');
  }

  await connectDb();

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    // eslint-disable-next-line no-console
    console.log('Admin already exists:', existing.email);
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const created = await User.create({
    email: email.toLowerCase().trim(),
    passwordHash,
    role: 'admin',
  });

  // eslint-disable-next-line no-console
  console.log('Admin created:', created.email);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
