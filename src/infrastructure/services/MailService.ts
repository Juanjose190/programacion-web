import nodemailer from 'nodemailer';
import { IMailService } from '../../domain/interfaces';
import { config } from '../../config';

export class MailService implements IMailService {
  private readonly transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.gmail.user,
        pass: config.gmail.appPassword,
      },
    });
  }

  async sendOtp(to: string, otp: string, userName: string): Promise<void> {
    const mailOptions: nodemailer.SendMailOptions = {
      from: `"📚 Biblioteca Segura" <${config.gmail.user}>`,
      to,
      subject: '🔐 Tu código de verificación — Biblioteca Segura',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #1e293b; margin-bottom: 8px;">Hola, ${userName} 👋</h2>
          <p style="color: #475569; font-size: 15px;">
            Has solicitado acceso al <strong>Sistema de Seguridad de la Biblioteca</strong>.
            Usa el siguiente código de verificación:
          </p>
          <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; font-size: 32px; font-weight: bold; letter-spacing: 12px; text-align: center; padding: 20px; border-radius: 8px; margin: 24px 0;">
            ${otp}
          </div>
          <p style="color: #64748b; font-size: 13px;">
            ⏱ Este código expira en <strong>${config.otp.ttlSeconds / 60} minutos</strong>.<br/>
            Si no solicitaste este código, ignora este correo.
          </p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="color: #94a3b8; font-size: 11px; text-align: center;">
            Biblioteca Segura API v1.0 — Seguridad de nivel empresarial
          </p>
        </div>
      `,
    };

    await this.transporter.sendMail(mailOptions);
  }
}
