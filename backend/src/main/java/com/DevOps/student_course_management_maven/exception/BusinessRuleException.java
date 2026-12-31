package com.DevOps.student_course_management_maven.exception;

/**
 * Thrown when a business rule is violated (e.g., duplicate enrollment, course
 * full, invalid grade).
 * Mapped to HTTP 409 Conflict by GlobalExceptionHandler.
 */
public class BusinessRuleException extends RuntimeException {

    public BusinessRuleException(String message) {
        super(message);
    }
}
