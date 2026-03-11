import express from 'express';
import cors from 'cors';
import { config } from './config';

import { UserRepository } from './infrastructure/repositories/UserRepository';
import { SessionRepository } from './infrastructure/repositories/SessionRepository';
import { BookRepository } from './infrastructure/repositories/BookRepository';

import { TtlCache } from './infrastructure/cache/TtlCache';
import { OtpRecord } from './domain/entities';

import { OtpService } from './infrastructure/services/OtpService';
import { MailService } from './infrastructure/services/MailService';
import { TokenService } from './infrastructure/services/TokenService';

import { LoginStep1UseCase } from './application/use-cases/LoginStep1UseCase';
import { LoginStep2UseCase } from './application/use-cases/LoginStep2UseCase';
import { RefreshTokenUseCase } from './application/use-cases/RefreshTokenUseCase';
import { GetStudentBooksUseCase } from './application/use-cases/GetStudentBooksUseCase';
import { GetAdminDashboardUseCase } from './application/use-cases/GetAdminDashboardUseCase';

import { AuthController } from './presentation/controllers/AuthController';
import { StudentController } from './presentation/controllers/StudentController';
import { AdminController } from './presentation/controllers/AdminController';

import { createAuthMiddleware } from './presentation/middlewares/authMiddleware';
import { errorHandler } from './presentation/middlewares/errorHandler';

import { createAuthRoutes } from './presentation/routes/authRoutes';
import { createStudentRoutes } from './presentation/routes/studentRoutes';
import { createAdminRoutes } from './presentation/routes/adminRoutes';

const userRepository = new UserRepository();
const sessionRepository = new SessionRepository();
const bookRepository = new BookRepository();

const otpCache = new TtlCache<string, OtpRecord>();

const otpService = new OtpService(otpCache);
const mailService = new MailService();
const tokenService = new TokenService();

const loginStep1UseCase = new LoginStep1UseCase(userRepository, otpService, mailService);
const loginStep2UseCase = new LoginStep2UseCase(userRepository, otpService, tokenService, sessionRepository);
const refreshTokenUseCase = new RefreshTokenUseCase(sessionRepository, tokenService, userRepository);
const getStudentBooksUseCase = new GetStudentBooksUseCase(bookRepository);
const getAdminDashboardUseCase = new GetAdminDashboardUseCase(bookRepository, sessionRepository);

const authController = new AuthController(loginStep1UseCase, loginStep2UseCase, refreshTokenUseCase);
const studentController = new StudentController(getStudentBooksUseCase);
const adminController = new AdminController(getAdminDashboardUseCase);

const authenticate = createAuthMiddleware(tokenService);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/v1/health', (_req, res) => {
    res.json({
        success: true,
        data: {
            status: 'UP',
            service: 'Library Security API',
            version: '1.0.0',
            timestamp: new Date().toISOString(),
        },
    });
});

app.use('/api/v1/auth', createAuthRoutes(authController));
app.use('/api/v1/student', createStudentRoutes(authenticate, studentController));
app.use('/api/v1/admin', createAdminRoutes(authenticate, adminController));

app.use(errorHandler);

app.listen(config.port, () => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   📚  BIBLIOTECA SEGURA — API de Seguridad               ║
║                                                          ║
║   🚀  Servidor corriendo en: http://localhost:${config.port}        ║
║   🌍  Entorno: ${config.nodeEnv.padEnd(40)}║
║                                                          ║
║   📋  Endpoints disponibles:                              ║
║       POST  /api/v1/auth/login-step1                     ║
║       POST  /api/v1/auth/login-step2                     ║
║       POST  /api/v1/auth/refresh-token                   ║
║       GET   /api/v1/student/mi-espacio  🔒 STUDENT       ║
║       GET   /api/v1/admin/dashboard     🔒 ADMIN          ║
║       GET   /api/v1/health              ❤️  Public        ║
║                                                          ║
║   👤  Usuarios seed:                                      ║
║       Admin:     AdminPass123!                           ║
║       Estudiante: StudentPass456!                        ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `);
});

export default app;
