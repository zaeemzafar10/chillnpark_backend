import mongoose,{connect} from 'mongoose';

import dotenv from 'dotenv';
// Load environment variables based on NODE_ENV
const env = process.env.NODE_ENV || "development";
dotenv.config({ path: `.env.${env}` });


export const connectDB = async () => {
  try {
    await connect(`${process.env.MONGODB_URI}`);
    console.log('Connected to DB');
  } catch (error) {
    console.error('DB not connected', error);
  }
};