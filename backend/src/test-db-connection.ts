// test-db-connection.ts
import mongoose from 'mongoose';
import { env } from './config/env.config';

async function testConnection() {
  try {
    console.log('Testing connection to:', env.MONGODB_URI);
    
    await mongoose.connect(env.MONGODB_URI, {
      dbName: 'icop-lms(test)',
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✅ Connection successful!');
    await mongoose.connection.db.admin().ping();
    console.log('✅ Ping successful!');
    
  } catch (error) {
    console.error('❌ Connection failed:', error);
  } finally {
    await mongoose.disconnect();
  }
}

testConnection();