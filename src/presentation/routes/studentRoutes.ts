import { Router, RequestHandler } from 'express';
import { Role } from '../../domain/entities';
import { authorize } from '../middlewares/rbacMiddleware';
import { StudentController } from '../controllers/StudentController';

export function createStudentRoutes(
    authenticate: RequestHandler,
    controller: StudentController
): Router {
    const router = Router();

    router.get(
        '/mi-espacio',
        authenticate,
        authorize(Role.STUDENT),
        controller.handleGetMySpace
    );

    return router;
}
