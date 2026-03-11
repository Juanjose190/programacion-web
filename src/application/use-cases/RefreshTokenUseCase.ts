import { IRefreshTokenUseCase, ISessionRepository, ITokenService, IUserRepository } from '../../domain/interfaces';
import { TokenPair } from '../../domain/types';
import { AuthenticationError, TokenExpiredError, NotFoundError } from '../../domain/errors';
import { config } from '../../config';

export class RefreshTokenUseCase implements IRefreshTokenUseCase {
    constructor(
        private readonly sessionRepo: ISessionRepository,
        private readonly tokenService: ITokenService,
        private readonly userRepo: IUserRepository
    ) { }

    execute(refreshToken: string): TokenPair {
        if (!refreshToken) {
            throw new AuthenticationError('Refresh token es obligatorio.');
        }

        const session = this.sessionRepo.findByRefreshToken(refreshToken);
        if (!session) {
            throw new AuthenticationError('Refresh token inválido o ya fue revocado.');
        }

        if (new Date() > session.expiresAt) {
            this.sessionRepo.revokeByRefreshToken(refreshToken);
            throw new TokenExpiredError('El refresh token ha expirado. Inicia sesión de nuevo.');
        }

        const user = this.userRepo.findById(session.userId);
        if (!user) {
            throw new NotFoundError('Usuario asociado a la sesión no encontrado.');
        }

        this.sessionRepo.revokeByRefreshToken(refreshToken);

        const newAccessToken = this.tokenService.generateAccessToken({
            sub: user.id,
            role: user.role,
        });

        const newRefreshToken = this.tokenService.generateRefreshToken();

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + config.jwt.refreshExpirationDays);

        this.sessionRepo.save({
            userId: user.id,
            refreshToken: newRefreshToken,
            expiresAt,
            createdAt: new Date(),
        });

        return {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }
}
