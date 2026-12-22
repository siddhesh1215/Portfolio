package com.siddhesh.portfolio.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.siddhesh.portfolio.domain.ContactSubmissionResult;
import com.siddhesh.portfolio.dto.ContactRequest;
import com.siddhesh.portfolio.exception.MailConfigurationException;
import com.siddhesh.portfolio.exception.RateLimitExceededException;
import com.siddhesh.portfolio.service.ClientIpResolver;
import com.siddhesh.portfolio.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ContactController.class)
class ContactControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ContactService contactService;

    @MockitoBean
    private ClientIpResolver clientIpResolver;

    private ContactRequest validRequest() {
        return ContactRequest.builder()
                .name("John Doe")
                .email("john@example.com")
                .subject("Job Opportunity")
                .message("I would like to discuss a software engineering opportunity.")
                .build();
    }

    @Test
    void submitContact_validRequest_returns200() throws Exception {
        when(clientIpResolver.resolve(any(HttpServletRequest.class))).thenReturn("127.0.0.1");
        when(contactService.submit(any(ContactRequest.class), anyString()))
                .thenReturn(new ContactSubmissionResult(Instant.parse("2026-12-20T10:00:00Z")));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.submittedAt").value("2026-12-20T10:00:00Z"));
    }

    @Test
    void submitContact_emptyName_returns400() throws Exception {
        ContactRequest req = validRequest();
        req.setName("");

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors.name").exists());
    }

    @Test
    void submitContact_invalidEmail_returns400() throws Exception {
        ContactRequest req = validRequest();
        req.setEmail("invalid-email");

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.email").exists());
    }

    @Test
    void submitContact_malformedJson_returns400() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{invalid"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Malformed JSON request body."));
    }

    @Test
    void submitContact_missingSmtpConfig_returns503() throws Exception {
        when(clientIpResolver.resolve(any(HttpServletRequest.class))).thenReturn("127.0.0.1");
        when(contactService.submit(any(ContactRequest.class), anyString()))
                .thenThrow(new MailConfigurationException("SMTP not configured"));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void submitContact_rateLimited_returns429WithRetryAfter() throws Exception {
        when(clientIpResolver.resolve(any(HttpServletRequest.class))).thenReturn("127.0.0.1");
        when(contactService.submit(any(ContactRequest.class), anyString()))
                .thenThrow(new RateLimitExceededException("Too many requests", 60));

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isTooManyRequests())
                .andExpect(header().string("Retry-After", "60"));
    }
}
