package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.domain.ContactMessage;
import com.siddhesh.portfolio.domain.ContactSubmissionResult;
import com.siddhesh.portfolio.domain.EmailMessage;
import com.siddhesh.portfolio.domain.ErrorCode;
import com.siddhesh.portfolio.domain.RateLimitDecision;
import com.siddhesh.portfolio.dto.ContactRequest;
import com.siddhesh.portfolio.exception.RateLimitExceededException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Instant;

/**
 * High-level orchestrator for contact form submissions.
 * Depends exclusively on abstractions and focused collaborators (DIP / SRP).
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRequestValidator validator;
    private final RateLimiter rateLimiter;
    private final EmailTemplateBuilder templateBuilder;
    private final EmailService emailService;

    public ContactSubmissionResult submit(ContactRequest request, String clientKey) {
        RateLimitDecision decision = rateLimiter.evaluate(clientKey);
        if (!decision.allowed()) {
            throw new RateLimitExceededException(
                    ErrorCode.RATE_LIMIT_EXCEEDED.getDefaultMessage(),
                    decision.retryAfterSeconds()
            );
        }

        Instant submittedAt = Instant.now();
        ContactMessage domainMessage = validator.validateAndBuild(request, submittedAt);
        EmailMessage emailMessage = templateBuilder.buildContactNotification(domainMessage);

        log.info("Submitting contact notification (subjectLength={}, messageLength={}).",
                domainMessage.subject().length(),
                domainMessage.message().length());

        emailService.send(emailMessage);
        return new ContactSubmissionResult(submittedAt);
    }
}
