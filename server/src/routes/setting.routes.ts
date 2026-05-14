import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/setting.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Rotas públicas
router.get('/', getSettings);

// Rotas protegidas
router.post('/', authMiddleware, updateSettings);

export default router;
