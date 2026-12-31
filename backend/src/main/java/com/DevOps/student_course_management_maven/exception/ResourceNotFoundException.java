package com.DevOps.student_course_management_maven.exception;

/**
 * Thrown when a requested resource (Student, Course, Enrollment, Faculty) is
 * not found.
 * Mapped to HTTP 404 by GlobalExceptionHandler.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String resourceName, Long id) {
        super(resourceName + " not found with id: " + id);
    }

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
