import crypto from 'crypto';
import { IOtpService, ICache } from '../../domain/interfaces';
import { OtpRecord } from '../../domain/entities';
import { config } from '../../config';

export class OtpService implements IOtpService {
    constructor(private readonly cache: ICache<string, OtpRecord>) { }

    async generateAndStore(userId: string): Promise<string> {
        const otp = crypto.randomInt(1000, 10000).toString();
        const otpHash = crypto.createHash('sha256').update(otp).digest('hex');

        const ttlMs = config.otp.ttlSeconds * 1000;
        const record: OtpRecord = {
            userId,
            otpHash,
            expiresAt: new Date(Date.now() + ttlMs),
        };

        this.cache.set(userId, record, ttlMs);

        return otp;
    }

    validate(userId: string, otp: string): boolean {
        const record = this.cache.get(userId);
        if (!record) return false;

        if (new Date() > record.expiresAt) {
            this.cache.delete(userId);
            return false;
        }

        const inputHash = crypto.createHash('sha256').update(otp).digest('hex');

        const a = Buffer.from(record.otpHash, 'hex');
        const b = Buffer.from(inputHash, 'hex');

        const isValid = a.length === b.length && crypto.timingSafeEqual(a, b);

        this.cache.delete(userId);

        return isValid;
    }
}
