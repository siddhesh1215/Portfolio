package com.siddhesh.portfolio.service.infrastructure;

import com.siddhesh.portfolio.config.PortfolioConstants;
import com.siddhesh.portfolio.config.RateLimitProperties;
import com.siddhesh.portfolio.domain.RateLimitDecision;
import com.siddhesh.portfolio.service.RateLimiter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * In-memory sliding-window implementation of {@link RateLimiter}.
 */
@Service
public class SlidingWindowRateLimiter implements RateLimiter {

    private final int maxRequests;
    private final Duration window;
    private final Clock clock;
    private final Map<String, Deque<Instant>> requestLogs = new ConcurrentHashMap<>();

    @Autowired
    public SlidingWindowRateLimiter(RateLimitProperties properties) {
        this(properties.getMaxRequests(), Duration.ofMinutes(Math.max(1L, properties.getWindowMinutes())), Clock.systemUTC());
    }

    SlidingWindowRateLimiter(int maxRequests, Duration window, Clock clock) {
        this.maxRequests = Math.max(1, maxRequests);
        this.window = window;
        this.clock = clock;
    }

    @Override
    public RateLimitDecision evaluate(String clientKey) {
        String key = (clientKey == null || clientKey.isBlank())
                ? PortfolioConstants.UNKNOWN_CLIENT
                : clientKey.trim();

        Instant now = clock.instant();
        Instant cutoff = now.minus(window);
        Deque<Instant> timestamps = requestLogs.computeIfAbsent(key, k -> new ArrayDeque<>());

        RateLimitDecision decision;
        synchronized (timestamps) {
            pruneExpired(timestamps, cutoff);

            if (timestamps.size() >= maxRequests) {
                Instant oldest = timestamps.peekFirst();
                long retryAfter = Duration.between(now, oldest.plus(window)).getSeconds();
                decision = RateLimitDecision.reject(retryAfter);
            } else {
                timestamps.addLast(now);
                decision = RateLimitDecision.permit();
            }
        }

        evictIdleClientsIfNeeded(cutoff);
        return decision;
    }

    private void pruneExpired(Deque<Instant> timestamps, Instant cutoff) {
        while (!timestamps.isEmpty() && timestamps.peekFirst().isBefore(cutoff)) {
            timestamps.pollFirst();
        }
    }

    private void evictIdleClientsIfNeeded(Instant cutoff) {
        if (requestLogs.size() <= PortfolioConstants.MAX_TRACKED_CLIENTS) {
            return;
        }
        requestLogs.entrySet().removeIf(entry -> {
            synchronized (entry.getValue()) {
                pruneExpired(entry.getValue(), cutoff);
                return entry.getValue().isEmpty();
            }
        });
    }
}
