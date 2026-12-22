package com.siddhesh.portfolio.service.infrastructure;

import com.siddhesh.portfolio.domain.RateLimitDecision;
import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;

import static org.junit.jupiter.api.Assertions.*;

class SlidingWindowRateLimiterTest {

    @Test
    void evaluate_permitsUpToLimitAndRejectsExcess() {
        Clock fixedClock = Clock.fixed(Instant.parse("2026-12-20T12:00:00Z"), ZoneOffset.UTC);
        SlidingWindowRateLimiter limiter = new SlidingWindowRateLimiter(2, Duration.ofMinutes(15), fixedClock);

        assertTrue(limiter.evaluate("127.0.0.1").allowed());
        assertTrue(limiter.evaluate("127.0.0.1").allowed());

        RateLimitDecision blocked = limiter.evaluate("127.0.0.1");
        assertFalse(blocked.allowed());
        assertTrue(blocked.retryAfterSeconds() > 0);

        // Separate client IP unaffected
        assertTrue(limiter.evaluate("10.0.0.2").allowed());
    }
}
