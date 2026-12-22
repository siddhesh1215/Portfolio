package com.siddhesh.portfolio.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "portfolio.rate-limit")
public class RateLimitProperties {

    private int maxRequests = 5;
    private long windowMinutes = 15;
}
