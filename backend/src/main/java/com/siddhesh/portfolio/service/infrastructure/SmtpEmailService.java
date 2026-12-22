package com.siddhesh.portfolio.service.infrastructure;

import com.siddhesh.portfolio.config.MailProperties;
import com.siddhesh.portfolio.domain.EmailMessage;
import com.siddhesh.portfolio.exception.MailConfigurationException;
import com.siddhesh.portfolio.exception.MailDeliveryException;
import com.siddhesh.portfolio.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.nio.charset.StandardCharsets;

/**
 * Infrastructure implementation of {@link EmailService} using Spring's JavaMailSender.
 * Honors LSP by strictly signaling configuration gaps with MailConfigurationException
 * and transport failures with MailDeliveryException.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class SmtpEmailService implements EmailService {

    private final JavaMailSender mailSender;
    private final MailProperties mailProperties;

    @Value("${spring.mail.username:}")
    private String smtpUsername;

    @Value("${spring.mail.password:}")
    private String smtpPassword;

    @Override
    public boolean isAvailable() {
        return StringUtils.hasText(smtpUsername)
                && StringUtils.hasText(smtpPassword)
                && StringUtils.hasText(mailProperties.getContactEmail());
    }

    @Override
    public void send(EmailMessage message) {
        if (!isAvailable()) {
            throw new MailConfigurationException("SMTP credentials are not configured.");
        }

        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    mimeMessage,
                    false,
                    StandardCharsets.UTF_8.name()
            );

            helper.setFrom(sanitizeHeader(message.from()));
            helper.setTo(sanitizeHeader(message.to()));
            if (StringUtils.hasText(message.replyTo())) {
                helper.setReplyTo(sanitizeHeader(message.replyTo()));
            }
            helper.setSubject(sanitizeHeader(message.subject()));
            helper.setText(message.body(), message.html());

            mailSender.send(mimeMessage);
            log.info("SMTP notification email delivered successfully.");
        } catch (MessagingException | MailException ex) {
            String causeType = ex.getCause() != null ? ex.getCause().getClass().getSimpleName() : "none";
            log.error("SMTP email delivery failed (errorType={}, causeType={}). Verify MAIL_HOST, MAIL_PORT, MAIL_USERNAME, and Gmail App Password.",
                    ex.getClass().getSimpleName(), causeType);
            throw new MailDeliveryException("Failed to send contact email.", ex);
        }
    }

    private String sanitizeHeader(String value) {
        return value == null ? "" : value.replaceAll("[\\r\\n]+", " ").trim();
    }
}
