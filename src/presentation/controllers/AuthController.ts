import { Request, Response, NextFunction } from 'express';
import { ILoginStep1UseCase, ILoginStep2UseCase, IRefreshTokenUseCase } from '../../domain/interfaces';

export class AuthController {
    constructor(
        private readonly loginStep1: ILoginStep1UseCase,
        private readonly loginStep2: ILoginStep2UseCase,
        private readonly refreshTokenUC: IRefreshTokenUseCase
    ) { }

    handleLoginStep1 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { email, password } = req.body as { email: string; password: string };
            const result = await this.loginStep1.execute(email, password);

            res.status(200).json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    };

    handleLoginStep2 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { email, otp } = req.body as { email: string; otp: string };
            const tokens = await this.loginStep2.execute(email, otp);

            res.status(200).json({
                success: true,
                data: {
                    accessToken: tokens.accessToken,
                    refreshToken: tokens.refreshToken,
                    tokenType: 'Bearer',
                    expiresIn: '15 segundos',
                },
            });
        } catch (error) {
            next(error);
        }
    };

    handleRefreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { refreshToken } = req.body as { refreshToken: string };
            const tokens = this.refreshTokenUC.execute(refreshToken);

            res.status(200).json({
                success: true,
                data: {
                    accessToken: tokens.accessToken,
                    refreshToken: tokens.refreshToken,
                    tokenType: 'Bearer',
                    expiresIn: '15 segundos',
                },
            });
        } catch (error) {
            next(error);
        }
    };
}
