import { Session } from '../../domain/entities';
import { ISessionRepository } from '../../domain/interfaces';

export class SessionRepository implements ISessionRepository {
    private readonly sessions: Map<string, Session> = new Map();

    save(session: Session): void {
        this.sessions.set(session.refreshToken, session);
    }

    findByRefreshToken(token: string): Session | undefined {
        return this.sessions.get(token);
    }

    revokeByRefreshToken(token: string): boolean {
        return this.sessions.delete(token);
    }

    revokeAllByUserId(userId: string): void {
        for (const [key, session] of this.sessions) {
            if (session.userId === userId) {
                this.sessions.delete(key);
            }
        }
    }

    getActiveSessionCount(): number {
        return this.sessions.size;
    }
}
