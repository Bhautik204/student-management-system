package com.DevOps.student_course_management_maven.dto;

import java.util.List;
import java.util.Map;

public class AdminStatsDTO {
    private long totalStudents;
    private long totalFaculty;
    private long totalCourses;
    private double monthlyRevenue;
    private List<Map<String, Object>> enrollmentGrowth;
    private List<Map<String, Object>> recentActivities;
    private List<Map<String, Object>> approvalsPending;
    private long pendingActions;

    // Getters and Setters
    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalFaculty() {
        return totalFaculty;
    }

    public void setTotalFaculty(long totalFaculty) {
        this.totalFaculty = totalFaculty;
    }

    public long getTotalCourses() {
        return totalCourses;
    }

    public void setTotalCourses(long totalCourses) {
        this.totalCourses = totalCourses;
    }

    public double getMonthlyRevenue() {
        return monthlyRevenue;
    }

    public void setMonthlyRevenue(double monthlyRevenue) {
        this.monthlyRevenue = monthlyRevenue;
    }

    public List<Map<String, Object>> getEnrollmentGrowth() {
        return enrollmentGrowth;
    }

    public void setEnrollmentGrowth(List<Map<String, Object>> enrollmentGrowth) {
        this.enrollmentGrowth = enrollmentGrowth;
    }

    public List<Map<String, Object>> getRecentActivities() {
        return recentActivities;
    }

    public void setRecentActivities(List<Map<String, Object>> recentActivities) {
        this.recentActivities = recentActivities;
    }

    public List<Map<String, Object>> getApprovalsPending() {
        return approvalsPending;
    }

    public void setApprovalsPending(List<Map<String, Object>> approvalsPending) {
        this.approvalsPending = approvalsPending;
    }

    public long getPendingActions() {
        return pendingActions;
    }

    public void setPendingActions(long pendingActions) {
        this.pendingActions = pendingActions;
    }
}
