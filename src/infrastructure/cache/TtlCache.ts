import { ICache } from '../../domain/interfaces';

interface CacheEntry<V> {
    value: V;
    timer: ReturnType<typeof setTimeout>;
}

export class TtlCache<K, V> implements ICache<K, V> {
    private readonly store: Map<K, CacheEntry<V>> = new Map();

    set(key: K, value: V, ttlMs: number): void {
        this.delete(key);

        const timer = setTimeout(() => {
            this.store.delete(key);
        }, ttlMs);

        if (timer.unref) {
            timer.unref();
        }

        this.store.set(key, { value, timer });
    }

    get(key: K): V | undefined {
        const entry = this.store.get(key);
        return entry?.value;
    }

    delete(key: K): boolean {
        const entry = this.store.get(key);
        if (entry) {
            clearTimeout(entry.timer);
            return this.store.delete(key);
        }
        return false;
    }

    has(key: K): boolean {
        return this.store.has(key);
    }
}
