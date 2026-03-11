import { ILoginStep2UseCase, IUserRepository, IOtpService, ITokenService, ISessionRepository } from '../../domain/interfaces';
import { LoginStep2Result } from '../../domain/types';
import { AuthenticationError, OtpExpiredError, ValidationError } from '../../domain/errors';
import { config } from '../../config';

export class LoginStep2UseCase implements ILoginStep2UseCase {
    constructor(
        private readonly userRepo: IUserRepository,
        private readonly otpService: IOtpService,
        private readonly tokenService: ITokenService,
        private readonly sessionRepo: ISessionRepository
    ) { }

    async execute(email: string, otp: string): Promise<LoginStep2Result> {
        if (!email || !otp) {
            throw new ValidationError('Email y código OTP son obligatorios.');
        }

        const user = this.userRepo.findByEmail(email);
        if (!user) {
            throw new AuthenticationError('Credenciales inválidas.');
        }

        const isValid = this.otpService.validate(user.id, otp);
        if (!isValid) {
            throw new OtpExpiredError();
        }

        const accessToken = this.tokenService.generateAccessToken({
            sub: user.id,
            role: user.role,
        });

        const refreshToken = this.tokenService.generateRefreshToken();

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + config.jwt.refreshExpirationDays);

        this.sessionRepo.save({
            userId: user.id,
            refreshToken,
            expiresAt,
            createdAt: new Date(),
        });

        return { accessToken, refreshToken };
    }
}
