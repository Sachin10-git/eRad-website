import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/contact', contactRateLimiter, submitContact);

export default router;
