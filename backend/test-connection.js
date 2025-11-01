import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing MongoDB Connection...');
console.log('📝 MongoDB URI:', process.env.MONGODB_URI?.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));

const testConnection = async () => {
  try {
    console.log('\n⏳ Connecting to MongoDB...');
    
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log('📍 Host:', conn.connection.host);
    console.log('🗄️  Database:', conn.connection.name);
    console.log('🔌 Ready State:', conn.connection.readyState);
    
    await mongoose.connection.close();
    console.log('\n👋 Connection closed successfully');
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ Connection Failed!');
    console.error('Error:', error.message);
    
    if (error.message.includes('ENOTFOUND')) {
      console.log('\n💡 Solutions:');
      console.log('   1. Check if your MongoDB Atlas cluster URL is correct');
      console.log('   2. Verify your internet connection');
      console.log('   3. Make sure the cluster is active in MongoDB Atlas');
      console.log('   4. Try using a local MongoDB: mongodb://localhost:27017/smart-city-dashboard');
    } else if (error.message.includes('authentication')) {
      console.log('\n💡 Solutions:');
      console.log('   1. Verify username and password are correct');
      console.log('   2. Check if the user has proper permissions');
      console.log('   3. Ensure password special characters are URL encoded');
    }
    
    process.exit(1);
  }
};

testConnection();
