package com.DevOps.student_course_management_maven.controller;

import com.DevOps.student_course_management_maven.dto.ApiResponse;
import com.DevOps.student_course_management_maven.exception.BusinessRuleException;
import com.DevOps.student_course_management_maven.exception.ResourceNotFoundException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;
import java.util.stream.Collectors;

/**
 * Centralized exception handler for all REST API endpoints.
 * Ensures every error returns a consistent JSON ApiResponse structure.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /**
     * 404 — Resource not found (Student, Course, Enrollment, Faculty).
     */
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse> handleResourceNotFound(ResourceNotFoundException ex) {
        log.warn("Resource not found: {}", ex.getMessage());
        ApiResponse response = new ApiResponse(
                HttpStatus.NOT_FOUND.value(),
                "Not Found",
                ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    /**
     * 409 — Business rule violation (duplicate enrollment, course full, invalid
     * grade/status).
     */
    @ExceptionHandler(BusinessRuleException.class)
    public ResponseEntity<ApiResponse> handleBusinessRuleViolation(BusinessRuleException ex) {
        log.warn("Business rule violation: {}", ex.getMessage());
        ApiResponse response = new ApiResponse(
                HttpStatus.CONFLICT.value(),
                "Conflict",
                ex.getMessage());
        return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
    }

    /**
     * 400 — Validation errors from @Valid annotations (field-level errors).
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse> handleValidationErrors(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = ex.getBindingResult().getFieldErrors().stream()
                .collect(Collectors.toMap(
                        error -> error.getField(),
                        error -> error.getDefaultMessage() != null ? error.getDefaultMessage() : "Invalid value",
                        (existing, replacement) -> existing));

        String message = "Validation failed for " + fieldErrors.size() + " field(s)";
        ApiResponse response = new ApiResponse(
                HttpStatus.BAD_REQUEST.value(),
                "Validation Failed",
                message,
                fieldErrors);
        return ResponseEntity.badRequest().body(response);
    }

    /**
     * 400/409 — Database integrity violations (e.g. unique constraint).
     */
    @ExceptionHandler(org.springframework.dao.DataIntegrityViolationException.class)
    public ResponseEntity<ApiResponse> handleDataIntegrityViolation(
            org.springframework.dao.DataIntegrityViolationException ex) {
        log.warn("Data integrity violation: {}", ex.getMessage());
        String message = "Database constraint violation. Please check if the data (like email or username) is already in use.";
        ApiResponse response = new ApiResponse(
                HttpStatus.CONFLICT.value(),
                "Conflict",
                message);
        return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
    }

    /**
     * 500 — Catch-all for unexpected exceptions. Logs full stack trace for
     * debugging
     * but returns a safe message to the client.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse> handleGenericException(Exception ex) {
        log.error("Unexpected error occurred", ex);
        ApiResponse response = new ApiResponse(
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "Internal Server Error",
                "Something went wrong. Please try again later.");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }
}
