import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Content from '../models/Content.js';
import mongoose from 'mongoose';

dotenv.config();

const list = async () => {
  try {
    await connectDB();
    const contents = await Content.find({}).lean();
    console.log('Found', contents.length, 'content items');
    contents.forEach((c) => {
      console.log({ id: c._id.toString(), userId: c.userId?.toString(), title: c.title, type: c.type });
    });
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Error listing content:', err);
    await mongoose.connection.close();
    process.exit(1);
  }
};

list();
