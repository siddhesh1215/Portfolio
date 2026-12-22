package com.siddhesh.portfolio.controller;

import com.siddhesh.portfolio.config.PortfolioConstants;
import com.siddhesh.portfolio.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping(PortfolioConstants.HEALTH_PATH)
@RequiredArgsConstructor
public class HealthController {

    private final EmailService emailService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> health() {
        return ResponseEntity.ok(Map.of(
                "status", PortfolioConstants.STATUS_UP,
                "service", PortfolioConstants.SERVICE_NAME,
                "mailConfigured", emailService.isAvailable(),
                "timestamp", Instant.now().toString()
        ));
    }
}
