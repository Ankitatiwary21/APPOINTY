import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Content from '../models/Content.js';

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    console.log('Seeding: Clearing existing test data (content and users with email demo@local)');
    await Content.deleteMany({});
    await User.deleteMany({ email: 'demo@local' });

    console.log('Creating demo user...');
    const user = await User.create({
      name: 'Demo User',
      email: 'demo@local',
      password: 'password123',
    });

    console.log('Creating demo content items...');
    const items = [
      { userId: user._id, title: 'Welcome Note', type: 'note', text: 'This is a demo note — welcome to Synapse!' },
      { userId: user._id, title: 'Article: Node Tips', type: 'article', url: 'https://nodejs.org', text: 'Must-read Node docs.' },
      { userId: user._id, title: 'Saved Link', type: 'link', url: 'https://example.com', text: 'Example link saved for demo.' },
    ];

    const created = await Content.insertMany(items);

    console.log(`Seed complete. Demo user id: ${user._id}`);
    console.log('Created content ids:', created.map((c) => c._id));

    // Close mongoose connection
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seed();
