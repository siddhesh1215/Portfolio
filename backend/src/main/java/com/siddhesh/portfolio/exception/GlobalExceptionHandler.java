package com.siddhesh.portfolio.exception;

import com.siddhesh.portfolio.domain.ErrorCode;
import com.siddhesh.portfolio.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.LinkedHashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            fieldErrors.putIfAbsent(error.getField(), error.getDefaultMessage());
        }
        return ResponseEntity
                .status(ErrorCode.VALIDATION_FAILED.getStatus())
                .body(ApiResponse.validationError(ErrorCode.VALIDATION_FAILED.getDefaultMessage(), fieldErrors));
    }

    @ExceptionHandler(InvalidContactRequestException.class)
    public ResponseEntity<ApiResponse<Void>> handleCustomValidation(InvalidContactRequestException ex) {
        return ResponseEntity
                .status(ErrorCode.VALIDATION_FAILED.getStatus())
                .body(ApiResponse.validationError(ex.getMessage(), ex.getFieldErrors()));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiResponse<Void>> handleMalformedBody(HttpMessageNotReadableException ex) {
        log.warn("Rejected malformed request body: {}", ex.getMostSpecificCause().getClass().getSimpleName());
        return ResponseEntity
                .status(ErrorCode.MALFORMED_REQUEST.getStatus())
                .body(ApiResponse.error(ErrorCode.MALFORMED_REQUEST.getDefaultMessage()));
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ApiResponse<Void>> handleMethodNotSupported() {
        return ResponseEntity
                .status(ErrorCode.METHOD_NOT_ALLOWED.getStatus())
                .body(ApiResponse.error(ErrorCode.METHOD_NOT_ALLOWED.getDefaultMessage()));
    }

    @ExceptionHandler(RateLimitExceededException.class)
    public ResponseEntity<ApiResponse<Void>> handleRateLimit(RateLimitExceededException ex) {
        return ResponseEntity
                .status(ErrorCode.RATE_LIMIT_EXCEEDED.getStatus())
                .header(HttpHeaders.RETRY_AFTER, String.valueOf(ex.getRetryAfterSeconds()))
                .body(ApiResponse.error(ex.getMessage()));
    }

    @ExceptionHandler(MailConfigurationException.class)
    public ResponseEntity<ApiResponse<Void>> handleMailConfig() {
        log.warn("Contact request rejected because email provider is not configured.");
        return ResponseEntity
                .status(ErrorCode.MAIL_NOT_CONFIGURED.getStatus())
                .body(ApiResponse.error(ErrorCode.MAIL_NOT_CONFIGURED.getDefaultMessage()));
    }

    @ExceptionHandler(MailDeliveryException.class)
    public ResponseEntity<ApiResponse<Void>> handleMailDelivery(MailDeliveryException ex) {
        String causeType = ex.getCause() != null ? ex.getCause().getClass().getSimpleName() : "unknown";
        log.error("Email delivery failed (causeType={}).", causeType);
        return ResponseEntity
                .status(ErrorCode.MAIL_DELIVERY_FAILED.getStatus())
                .body(ApiResponse.error(ErrorCode.MAIL_DELIVERY_FAILED.getDefaultMessage()));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleUnexpected(Exception ex) {
        log.error("Unhandled server exception (type={}).", ex.getClass().getSimpleName());
        return ResponseEntity
                .status(ErrorCode.INTERNAL_ERROR.getStatus())
                .body(ApiResponse.error(ErrorCode.INTERNAL_ERROR.getDefaultMessage()));
    }
}
