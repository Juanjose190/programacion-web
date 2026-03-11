import { Router, RequestHandler } from 'express';
import { Role } from '../../domain/entities';
import { authorize } from '../middlewares/rbacMiddleware';
import { AdminController } from '../controllers/AdminController';

export function createAdminRoutes(
    authenticate: RequestHandler,
    controller: AdminController
): Router {
    const router = Router();

    router.get(
        '/dashboard',
        authenticate,
        authorize(Role.ADMIN),
        controller.handleGetDashboard
    );

    return router;
}
