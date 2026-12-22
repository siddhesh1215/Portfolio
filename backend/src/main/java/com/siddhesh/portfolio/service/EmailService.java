package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.domain.EmailMessage;

/**
 * Email delivery abstraction (DIP / OCP / LSP / ISP).
 * Additional providers (e.g., SendGrid, SES) can implement this contract
 * without modifying ContactService.
 */
public interface EmailService {

    boolean isAvailable();

    void send(EmailMessage message);
}
