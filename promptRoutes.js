import express from 'express';
import { getPrompts, getPromptById } from '../controllers/promptController';

const router = express.Router();

router.route('/').get(getPrompts);
router.route('/:id').get(getPromptById);

export default router;