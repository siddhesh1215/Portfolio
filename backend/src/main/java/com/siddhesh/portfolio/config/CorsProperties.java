package com.siddhesh.portfolio.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.Arrays;

@Getter
@Setter
@ConfigurationProperties(prefix = "portfolio.cors")
public class CorsProperties {

    private String allowedOrigins = "http://localhost:5173,http://127.0.0.1:5173";

    public String[] resolveAllowedOrigins() {
        return Arrays.stream(allowedOrigins.split(","))
                .map(String::trim)
                .filter(origin -> !origin.isEmpty())
                .toArray(String[]::new);
    }
}
