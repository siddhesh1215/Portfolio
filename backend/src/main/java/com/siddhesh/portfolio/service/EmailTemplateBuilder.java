package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.config.MailProperties;
import com.siddhesh.portfolio.config.PortfolioConstants;
import com.siddhesh.portfolio.domain.ContactMessage;
import com.siddhesh.portfolio.domain.EmailMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

/**
 * Single Responsibility: formats a ContactMessage domain object into an EmailMessage.
 */
@Component
@RequiredArgsConstructor
public class EmailTemplateBuilder {

    private static final DateTimeFormatter DISPLAY_TIME_FORMAT = DateTimeFormatter
            .ofPattern("dd MMM yyyy, hh:mm:ss a z")
            .withZone(ZoneId.of(PortfolioConstants.DEFAULT_ZONE_ID));

    private final MailProperties mailProperties;

    @Value("${spring.mail.username:}")
    private String defaultSender;

    public EmailMessage buildContactNotification(ContactMessage contact) {
        String fromAddress = StringUtils.hasText(mailProperties.getFrom())
                ? mailProperties.getFrom().trim()
                : defaultSender.trim();

        String toAddress = mailProperties.getContactEmail().trim();
        String subject = PortfolioConstants.EMAIL_SUBJECT_PREFIX + contact.subject();
        String formattedTime = DISPLAY_TIME_FORMAT.format(contact.submittedAt());

        String body = """
                New message submitted via your Developer Portfolio contact form.

                ------------------------------------------------------------
                Name      : %s
                Email     : %s
                Subject   : %s
                Submitted : %s
                ------------------------------------------------------------

                Message:
                %s

                ------------------------------------------------------------
                Reply directly to this email to respond to %s.
                """.formatted(
                contact.name(),
                contact.email(),
                contact.subject(),
                formattedTime,
                contact.message(),
                contact.name()
        );

        return new EmailMessage(fromAddress, toAddress, contact.email(), subject, body, false);
    }
}
