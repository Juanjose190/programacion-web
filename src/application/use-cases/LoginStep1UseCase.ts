import bcrypt from 'bcryptjs';
import { ILoginStep1UseCase, IUserRepository, IOtpService, IMailService } from '../../domain/interfaces';
import { LoginStep1Result } from '../../domain/types';
import { AuthenticationError, ValidationError } from '../../domain/errors';
import { config } from '../../config';

export class LoginStep1UseCase implements ILoginStep1UseCase {
    constructor(
        private readonly userRepo: IUserRepository,
        private readonly otpService: IOtpService,
        private readonly mailService: IMailService
    ) { }

    async execute(email: string, password: string): Promise<LoginStep1Result> {
        if (!email || !password) {
            throw new ValidationError('Email y contraseña son obligatorios.');
        }

        const user = this.userRepo.findByEmail(email);
        if (!user) {
            throw new AuthenticationError('Credenciales inválidas.');
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new AuthenticationError('Credenciales inválidas.');
        }

        const otp = await this.otpService.generateAndStore(user.id);
        await this.mailService.sendOtp(user.email, otp, user.name);

        return {
            message: `Se ha enviado un código de verificación a ${this.maskEmail(user.email)}`,
            expiresInSeconds: config.otp.ttlSeconds,
        };
    }

    private maskEmail(email: string): string {
        const [local, domain] = email.split('@');
        const masked = local.slice(0, 2) + '***';
        return `${masked}@${domain}`;
    }
}
