package com.siddhesh.portfolio.exception;

import lombok.Getter;

import java.util.Map;

@Getter
public class InvalidContactRequestException extends RuntimeException {

    private final Map<String, String> fieldErrors;

    public InvalidContactRequestException(String message, Map<String, String> fieldErrors) {
        super(message);
        this.fieldErrors = fieldErrors;
    }
}
