import Prompt from '../models/promptModel';

// Fetch all public prompts for gallery
export const getPrompts = async (req, res) => {
    try {
        const prompts = await Prompt.find({}).select('-promptText');
        res.status(200).json(prompts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Fetch signle prompt details
export const getPromptById = async (req, res) => {
    try {
        const prompt = await Prompt.findById(req.params.id).select('-promptText');
        if(prompt) {
            res.status(200).json(prompt);
        } else {
            res.status(404).json({ message: 'Prompt not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};