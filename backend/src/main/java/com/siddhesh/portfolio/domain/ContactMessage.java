package com.siddhesh.portfolio.domain;

import java.time.Instant;

public record ContactMessage(
        String name,
        String email,
        String subject,
        String message,
        Instant submittedAt
) {
}
