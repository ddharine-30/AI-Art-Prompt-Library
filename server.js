import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import promptRoutes from './routes/promptRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json()); // parse incoming json payloads
app.use(cors()); // allow cross-origin requests
app.use(helmet()); // secure HTTP headers
app.use(morgan('dev')); // log route requests in the terminal

// Connecting MongoDB
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected..`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};

// Routes
app.get('/api/health', (req, res) => {
    res.status(200).json({status: 'success', message: "API is running smoothly"});
});

app.use('/api/prompts', promptRoutes);

app.listen(PORT, async () => {
    await connectDB();
    console.log(`Server running in ${process.env.NODE_ENV} mode on ${PORT}`);
});