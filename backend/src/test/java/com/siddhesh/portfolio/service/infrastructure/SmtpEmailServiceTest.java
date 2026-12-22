package com.siddhesh.portfolio.service.infrastructure;

import com.siddhesh.portfolio.config.MailProperties;
import com.siddhesh.portfolio.domain.EmailMessage;
import com.siddhesh.portfolio.exception.MailConfigurationException;
import jakarta.mail.Session;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import org.junit.jupiter.api.Test;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Properties;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class SmtpEmailServiceTest {

    @Test
    void send_missingCredentials_throwsMailConfigurationException() {
        JavaMailSender mailSender = mock(JavaMailSender.class);
        MailProperties props = new MailProperties();
        props.setContactEmail("siddheshkatale1215@gmail.com");

        SmtpEmailService service = new SmtpEmailService(mailSender, props);
        ReflectionTestUtils.setField(service, "smtpUsername", "");
        ReflectionTestUtils.setField(service, "smtpPassword", "");

        EmailMessage message = new EmailMessage(
                "sender@gmail.com",
                "siddheshkatale1215@gmail.com",
                "jane@example.com",
                "Portfolio Contact: Hello",
                "Body",
                false
        );

        assertFalse(service.isAvailable());
        assertThrows(MailConfigurationException.class, () -> service.send(message));
        verify(mailSender, never()).send(any(MimeMessage.class));
    }

    @Test
    void send_validCredentials_setsReplyToSubjectAndBody() throws Exception {
        JavaMailSender mailSender = mock(JavaMailSender.class);
        MimeMessage mimeMessage = new MimeMessage(Session.getInstance(new Properties()));
        when(mailSender.createMimeMessage()).thenReturn(mimeMessage);

        MailProperties props = new MailProperties();
        props.setFrom("sender@gmail.com");
        props.setContactEmail("siddheshkatale1215@gmail.com");

        SmtpEmailService service = new SmtpEmailService(mailSender, props);
        ReflectionTestUtils.setField(service, "smtpUsername", "sender@gmail.com");
        ReflectionTestUtils.setField(service, "smtpPassword", "app-password");

        EmailMessage message = new EmailMessage(
                "sender@gmail.com",
                "siddheshkatale1215@gmail.com",
                "jane@example.com",
                "Portfolio Contact: Backend Role",
                "Hello from Jane",
                false
        );

        assertTrue(service.isAvailable());
        service.send(message);

        verify(mailSender, times(1)).send(mimeMessage);
        assertEquals("Portfolio Contact: Backend Role", mimeMessage.getSubject());
        assertEquals("siddheshkatale1215@gmail.com", ((InternetAddress) mimeMessage.getAllRecipients()[0]).getAddress());
        assertEquals("jane@example.com", ((InternetAddress) mimeMessage.getReplyTo()[0]).getAddress());
        assertEquals("Hello from Jane", mimeMessage.getContent().toString());
    }
}
