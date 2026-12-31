package com.DevOps.student_course_management_maven.dto;

public class LoginResponse {
    private String token;
    private String role;
    private Long targetId;

    public LoginResponse(String token, String role, Long targetId) {
        this.token = token;
        this.role = role;
        this.targetId = targetId;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Long getTargetId() {
        return targetId;
    }

    public void setTargetId(Long targetId) {
        this.targetId = targetId;
    }
}
