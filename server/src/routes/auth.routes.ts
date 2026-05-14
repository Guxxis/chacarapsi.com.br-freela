import { Router } from 'express';
import { login, createInitialUser } from '../controllers/auth.controller';

const router = Router();

router.post('/login', login);
router.post('/init', createInitialUser);

export default router;
