package com.siddhesh.portfolio.domain;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    VALIDATION_FAILED(HttpStatus.BAD_REQUEST, "Please fix the highlighted fields."),
    MALFORMED_REQUEST(HttpStatus.BAD_REQUEST, "Malformed JSON request body."),
    METHOD_NOT_ALLOWED(HttpStatus.METHOD_NOT_ALLOWED, "HTTP method not allowed for this endpoint."),
    RATE_LIMIT_EXCEEDED(HttpStatus.TOO_MANY_REQUESTS, "Too many contact requests from your IP. Please try again later."),
    MAIL_NOT_CONFIGURED(HttpStatus.SERVICE_UNAVAILABLE, "Email service is not configured on the server yet. Please reach out directly at siddheshkatale1215@gmail.com."),
    MAIL_DELIVERY_FAILED(HttpStatus.BAD_GATEWAY, "Unable to send your message right now. Please try again shortly or email siddheshkatale1215@gmail.com directly."),
    INTERNAL_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected error occurred. Please try again later.");

    private final HttpStatus status;
    private final String defaultMessage;
}
