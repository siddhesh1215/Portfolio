package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.config.MailProperties;
import com.siddhesh.portfolio.domain.ContactSubmissionResult;
import com.siddhesh.portfolio.domain.EmailMessage;
import com.siddhesh.portfolio.domain.RateLimitDecision;
import com.siddhesh.portfolio.dto.ContactRequest;
import com.siddhesh.portfolio.exception.RateLimitExceededException;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ContactServiceTest {

    @Test
    void submit_validRequest_orchestratesCollaboratorsAndSendsEmail() {
        ContactRequestValidator validator = new ContactRequestValidator();
        RateLimiter rateLimiter = mock(RateLimiter.class);
        when(rateLimiter.evaluate("127.0.0.1")).thenReturn(RateLimitDecision.permit());

        MailProperties mailProps = new MailProperties();
        mailProps.setFrom("sender@gmail.com");
        mailProps.setContactEmail("siddheshkatale1215@gmail.com");
        EmailTemplateBuilder builder = new EmailTemplateBuilder(mailProps);

        EmailService emailService = mock(EmailService.class);
        ContactService service = new ContactService(validator, rateLimiter, builder, emailService);

        ContactRequest request = ContactRequest.builder()
                .name("Alex")
                .email("alex@example.com")
                .subject("Collaboration")
                .message("Interested in collaborating on a Spring Boot backend project.")
                .build();

        ContactSubmissionResult result = service.submit(request, "127.0.0.1");

        assertNotNull(result.submittedAt());
        ArgumentCaptor<EmailMessage> captor = ArgumentCaptor.forClass(EmailMessage.class);
        verify(emailService, times(1)).send(captor.capture());
        assertEquals("Portfolio Contact: Collaboration", captor.getValue().subject());
        assertEquals("alex@example.com", captor.getValue().replyTo());
        assertEquals("siddheshkatale1215@gmail.com", captor.getValue().to());
    }

    @Test
    void submit_rateLimited_throwsWithoutCallingEmailService() {
        RateLimiter rateLimiter = mock(RateLimiter.class);
        when(rateLimiter.evaluate("127.0.0.1")).thenReturn(RateLimitDecision.reject(120));

        EmailService emailService = mock(EmailService.class);
        ContactService service = new ContactService(
                new ContactRequestValidator(),
                rateLimiter,
                new EmailTemplateBuilder(new MailProperties()),
                emailService
        );

        ContactRequest request = ContactRequest.builder()
                .name("Alex")
                .email("alex@example.com")
                .subject("Hello")
                .message("Valid message body content here.")
                .build();

        assertThrows(RateLimitExceededException.class, () -> service.submit(request, "127.0.0.1"));
        verify(emailService, never()).send(any(EmailMessage.class));
    }
}
