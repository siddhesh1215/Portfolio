package com.siddhesh.portfolio.config;

public final class PortfolioConstants {

    private PortfolioConstants() {
    }

    public static final String API_PREFIX = "/api";
    public static final String CONTACT_PATH = API_PREFIX + "/contact";
    public static final String HEALTH_PATH = API_PREFIX + "/health";

    public static final String SERVICE_NAME = "portfolio-backend";
    public static final String STATUS_UP = "UP";
    public static final String DEFAULT_ZONE_ID = "Asia/Kolkata";
    public static final String EMAIL_SUBJECT_PREFIX = "Portfolio Contact: ";
    public static final String HEADER_FORWARDED_FOR = "X-Forwarded-For";
    public static final String UNKNOWN_CLIENT = "unknown";

    public static final int NAME_MIN_LENGTH = 2;
    public static final int NAME_MAX_LENGTH = 100;
    public static final int EMAIL_MAX_LENGTH = 150;
    public static final int SUBJECT_MIN_LENGTH = 3;
    public static final int SUBJECT_MAX_LENGTH = 150;
    public static final int MESSAGE_MIN_LENGTH = 10;
    public static final int MESSAGE_MAX_LENGTH = 3000;

    public static final int MAX_TRACKED_CLIENTS = 1000;
}
