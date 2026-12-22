package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.domain.ContactMessage;
import com.siddhesh.portfolio.dto.ContactRequest;
import com.siddhesh.portfolio.exception.InvalidContactRequestException;
import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.*;

class ContactRequestValidatorTest {

    private final ContactRequestValidator validator = new ContactRequestValidator();

    @Test
    void validateAndBuild_validRequest_returnsTrimmedDomainObject() {
        ContactRequest request = ContactRequest.builder()
                .name("  Siddhesh  ")
                .email("  john@example.com  ")
                .subject("  Backend Role  ")
                .message("  I would like to discuss a software engineering opportunity.  ")
                .build();

        Instant now = Instant.parse("2026-12-20T12:00:00Z");
        ContactMessage message = validator.validateAndBuild(request, now);

        assertEquals("Siddhesh", message.name());
        assertEquals("john@example.com", message.email());
        assertEquals("Backend Role", message.subject());
        assertEquals(now, message.submittedAt());
    }

    @Test
    void validateAndBuild_headerInjectionAttempt_throwsInvalidContactRequestException() {
        ContactRequest request = ContactRequest.builder()
                .name("John\r\nBcc: evil@example.com")
                .email("john@example.com")
                .subject("Valid Subject")
                .message("Valid message body content here.")
                .build();

        InvalidContactRequestException ex = assertThrows(
                InvalidContactRequestException.class,
                () -> validator.validateAndBuild(request, Instant.now())
        );
        assertTrue(ex.getFieldErrors().containsKey("name"));
    }
}
