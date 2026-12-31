import mongoose from 'mongoose'

export default async function connectDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/resume_io'
  try {
    await mongoose.connect(uri)
    console.log('MongoDB connected')
  } catch (error) {
    console.warn(`MongoDB unavailable: ${error.message}`)
  }
}
