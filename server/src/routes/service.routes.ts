import { Router } from 'express';
import { getServices, getServiceBySlug, createService, updateService, deleteService } from '../controllers/service.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Rotas públicas
router.get('/', getServices);
router.get('/:slug', getServiceBySlug);

// Rotas protegidas
router.post('/', authMiddleware, createService);
router.put('/:id', authMiddleware, updateService);
router.delete('/:id', authMiddleware, deleteService);

export default router;
