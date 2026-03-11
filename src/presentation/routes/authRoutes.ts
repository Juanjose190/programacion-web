import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';

export function createAuthRoutes(controller: AuthController): Router {
    const router = Router();

    router.post('/login-step1', controller.handleLoginStep1);
    router.post('/login-step2', controller.handleLoginStep2);
    router.post('/refresh-token', controller.handleRefreshToken);

    return router;
}
