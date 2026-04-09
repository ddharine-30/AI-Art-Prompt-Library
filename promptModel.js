import mongoose from 'mongoose';

const promptSchema = new mongoose.Schema({
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    promptText: {
        type: String,
        required: true,
    },
    aiModel: {
        type: String,
        reuqired: true,
    },
    price: {
        type: Number,
        required: true,
        default: 0,
    },
    previewImage: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
}, { timestamps: true });

export default mongoose.model('Prompt', promptSchema);