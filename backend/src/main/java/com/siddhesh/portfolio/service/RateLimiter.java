package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.domain.RateLimitDecision;

/**
 * Rate-limiting abstraction (DIP / OCP / ISP).
 */
public interface RateLimiter {

    RateLimitDecision evaluate(String clientKey);
}
