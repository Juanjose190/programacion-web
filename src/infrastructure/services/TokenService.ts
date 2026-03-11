import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { ITokenService } from '../../domain/interfaces';
import { JwtPayload } from '../../domain/types';
import { TokenExpiredError, AuthenticationError } from '../../domain/errors';
import { config } from '../../config';

export class TokenService implements ITokenService {
    generateAccessToken(payload: JwtPayload): string {
        return jwt.sign(
            { sub: payload.sub, role: payload.role },
            config.jwt.secret,
            { expiresIn: 15, algorithm: 'HS256' }
        );
    }

    generateRefreshToken(): string {
        return crypto.randomBytes(64).toString('hex');
    }

    verifyAccessToken(token: string): JwtPayload {
        try {
            const decoded = jwt.verify(token, config.jwt.secret, {
                algorithms: ['HS256'],
            }) as jwt.JwtPayload;

            return {
                sub: decoded['sub'] as string,
                role: decoded['role'] as JwtPayload['role'],
                iat: decoded['iat'],
                exp: decoded['exp'],
            };
        } catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                throw new TokenExpiredError('El Access Token ha expirado. Usa /auth/refresh-token para obtener uno nuevo.');
            }
            if (error instanceof jwt.JsonWebTokenError) {
                throw new AuthenticationError('Token inválido o malformado.');
            }
            throw new AuthenticationError('Error al verificar el token.');
        }
    }
}
