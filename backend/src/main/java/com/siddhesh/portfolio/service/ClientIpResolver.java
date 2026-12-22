package com.siddhesh.portfolio.service;

import com.siddhesh.portfolio.config.PortfolioConstants;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

/**
 * Single Responsibility: resolves the caller IP address from an incoming HTTP request.
 */
@Component
public class ClientIpResolver {

    public String resolve(HttpServletRequest request) {
        if (request == null) {
            return PortfolioConstants.UNKNOWN_CLIENT;
        }

        String forwardedFor = request.getHeader(PortfolioConstants.HEADER_FORWARDED_FOR);
        if (forwardedFor != null && !forwardedFor.isBlank()) {
            return forwardedFor.split(",")[0].trim();
        }

        String remoteAddr = request.getRemoteAddr();
        return (remoteAddr == null || remoteAddr.isBlank())
                ? PortfolioConstants.UNKNOWN_CLIENT
                : remoteAddr.trim();
    }
}
