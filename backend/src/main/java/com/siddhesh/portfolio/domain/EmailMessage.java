package com.siddhesh.portfolio.domain;

public record EmailMessage(
        String from,
        String to,
        String replyTo,
        String subject,
        String body,
        boolean html
) {
}
