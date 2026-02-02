import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app';

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/event-organiser';

const connectDB = async (): Promise<void> => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

const startServer = async (): Promise<void> => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`API Endpoints:`);
        console.log(`   GET    /api/events      - Get all events`);
        console.log(`   POST   /api/events      - Create event`);
        console.log(`   GET    /api/events/:id  - Get single event`);
        console.log(`   PUT    /api/events/:id  - Update event`);
        console.log(`   DELETE /api/events/:id  - Delete event`);
    });
};

startServer();
