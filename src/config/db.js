const mongoose = require('mongoose');

async function connectDb() {
  const mode = String(process.env.DATA_MODE || 'mongo').toLowerCase();
  if (mode === 'file') {
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(uri);
}

module.exports = { connectDb };
