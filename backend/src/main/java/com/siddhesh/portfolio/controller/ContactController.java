package com.siddhesh.portfolio.controller;

import com.siddhesh.portfolio.config.PortfolioConstants;
import com.siddhesh.portfolio.domain.ContactSubmissionResult;
import com.siddhesh.portfolio.dto.ApiResponse;
import com.siddhesh.portfolio.dto.ContactRequest;
import com.siddhesh.portfolio.service.ClientIpResolver;
import com.siddhesh.portfolio.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Single Responsibility: HTTP request/response boundary for contact submissions.
 */
@RestController
@RequestMapping(PortfolioConstants.CONTACT_PATH)
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;
    private final ClientIpResolver clientIpResolver;

    @PostMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> submitContact(
            @Valid @RequestBody ContactRequest request,
            HttpServletRequest httpRequest
    ) {
        String clientIp = clientIpResolver.resolve(httpRequest);
        ContactSubmissionResult result = contactService.submit(request, clientIp);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.ok(
                        "Thank you! Your message has been sent successfully.",
                        Map.of("submittedAt", result.submittedAt().toString())
                ));
    }
}
