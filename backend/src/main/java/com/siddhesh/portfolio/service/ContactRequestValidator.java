package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.config.PortfolioConstants;
import com.siddhesh.portfolio.domain.ContactMessage;
import com.siddhesh.portfolio.dto.ContactRequest;
import com.siddhesh.portfolio.exception.InvalidContactRequestException;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Single Responsibility: enforces domain-level contact rules (trimmed lengths,
 * CRLF header-injection prevention) and converts a valid DTO into an immutable domain record.
 */
@Component
public class ContactRequestValidator {

    public ContactMessage validateAndBuild(ContactRequest request, Instant submittedAt) {
        if (request == null) {
            throw new InvalidContactRequestException(
                    "Contact request body is required.",
                    Map.of("request", "Request body cannot be empty.")
            );
        }

        Map<String, String> errors = new LinkedHashMap<>();

        String name = normalize(request.getName());
        String email = normalize(request.getEmail());
        String subject = normalize(request.getSubject());
        String message = request.getMessage() == null ? "" : request.getMessage().trim();

        validateTextField("name", name, PortfolioConstants.NAME_MIN_LENGTH, PortfolioConstants.NAME_MAX_LENGTH, "Name", errors);
        validateHeaderSafe("name", name, "Name", errors);

        if (email.isEmpty()) {
            errors.put("email", "Email is required.");
        } else if (email.length() > PortfolioConstants.EMAIL_MAX_LENGTH) {
            errors.put("email", "Email must not exceed " + PortfolioConstants.EMAIL_MAX_LENGTH + " characters.");
        } else {
            validateHeaderSafe("email", email, "Email", errors);
        }

        validateTextField("subject", subject, PortfolioConstants.SUBJECT_MIN_LENGTH, PortfolioConstants.SUBJECT_MAX_LENGTH, "Subject", errors);
        validateHeaderSafe("subject", subject, "Subject", errors);

        validateTextField("message", message, PortfolioConstants.MESSAGE_MIN_LENGTH, PortfolioConstants.MESSAGE_MAX_LENGTH, "Message", errors);

        if (!errors.isEmpty()) {
            throw new InvalidContactRequestException("Please fix the highlighted fields.", errors);
        }

        return new ContactMessage(name, email, subject, message, submittedAt);
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim();
    }

    private void validateTextField(
            String field,
            String value,
            int minLength,
            int maxLength,
            String label,
            Map<String, String> errors
    ) {
        if (value.isEmpty()) {
            errors.put(field, label + " is required.");
        } else if (value.length() < minLength || value.length() > maxLength) {
            errors.put(field, label + " must be between " + minLength + " and " + maxLength + " characters.");
        }
    }

    private void validateHeaderSafe(String field, String value, String label, Map<String, String> errors) {
        if (value.contains("\r") || value.contains("\n")) {
            errors.putIfAbsent(field, label + " must not contain line breaks.");
        }
    }
}
