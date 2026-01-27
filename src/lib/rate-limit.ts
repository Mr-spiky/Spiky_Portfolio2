import 'server-only';

interface RateLimitConfig {
    uniqueTokenPerInterval: number;
    interval: number;
}

export function rateLimit(options: RateLimitConfig) {
    const tokenCache = new Map();
    let lastIntervalStart = Date.now();

    return {
        check: (limit: number, token: string) =>
            new Promise<void>((resolve, reject) => {
                const now = Date.now();

                // Reset cache if interval passed
                if (now - lastIntervalStart > options.interval) {
                    lastIntervalStart = now;
                    tokenCache.clear();
                }

                const tokenCount = tokenCache.get(token) || [0];
                if (tokenCount[0] === 0) {
                    tokenCache.set(token, tokenCount);
                }
                tokenCount[0] += 1;

                const currentUsage = tokenCount[0];
                const isRateLimited = currentUsage > limit;

                if (isRateLimited) {
                    reject('Rate limit exceeded');
                } else {
                    resolve();
                }
            }),
    };
}
