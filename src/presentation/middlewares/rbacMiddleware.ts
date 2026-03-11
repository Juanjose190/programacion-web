import { Request, Response, NextFunction } from 'express';
import { Role } from '../../domain/entities';
import { AuthorizationError, AuthenticationError } from '../../domain/errors';

export function authorize(...allowedRoles: Role[]) {
    return (req: Request, _res: Response, next: NextFunction): void => {
        try {
            if (!req.user) {
                throw new AuthenticationError('Debe autenticarse antes de verificar permisos.');
            }

            const userRole = req.user.role as Role;

            if (!allowedRoles.includes(userRole)) {
                throw new AuthorizationError(
                    `Rol '${userRole}' no tiene permisos. Roles requeridos: [${allowedRoles.join(', ')}]`
                );
            }

            next();
        } catch (error) {
            next(error);
        }
    };
}
