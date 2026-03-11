import { Request, Response, NextFunction } from 'express';
import { ITokenService } from '../../domain/interfaces';
import { AuthenticationError } from '../../domain/errors';
import { AuthenticatedPayload } from '../../domain/types';

declare global {
    namespace Express {
        interface Request {
            user?: AuthenticatedPayload;
        }
    }
}

export function createAuthMiddleware(tokenService: ITokenService) {
    return (req: Request, _res: Response, next: NextFunction): void => {
        try {
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                throw new AuthenticationError('Token de acceso no proporcionado. Incluye el header: Authorization: Bearer <token>');
            }

            const token = authHeader.split(' ')[1];
            if (!token) {
                throw new AuthenticationError('Formato de token inválido.');
            }

            const payload = tokenService.verifyAccessToken(token);

            req.user = {
                userId: payload.sub,
                role: payload.role,
            };

            next();
        } catch (error) {
            next(error);
        }
    };
}
