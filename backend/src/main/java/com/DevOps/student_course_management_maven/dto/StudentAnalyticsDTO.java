package com.DevOps.student_course_management_maven.dto;

import java.util.List;
import java.util.Map;

public class StudentAnalyticsDTO {
    private Map<String, Object> studentInfo;
    private List<Map<String, Object>> enrollmentTrends;
    private List<Map<String, Object>> graduationByDept;
    private Map<String, Integer> gradeDistribution;
    private List<Map<String, Object>> programRankings;

    // Getters and Setters
    public Map<String, Object> getStudentInfo() {
        return studentInfo;
    }

    public void setStudentInfo(Map<String, Object> studentInfo) {
        this.studentInfo = studentInfo;
    }

    public List<Map<String, Object>> getEnrollmentTrends() {
        return enrollmentTrends;
    }

    public void setEnrollmentTrends(List<Map<String, Object>> enrollmentTrends) {
        this.enrollmentTrends = enrollmentTrends;
    }

    public List<Map<String, Object>> getGraduationByDept() {
        return graduationByDept;
    }

    public void setGraduationByDept(List<Map<String, Object>> graduationByDept) {
        this.graduationByDept = graduationByDept;
    }

    public Map<String, Integer> getGradeDistribution() {
        return gradeDistribution;
    }

    public void setGradeDistribution(Map<String, Integer> gradeDistribution) {
        this.gradeDistribution = gradeDistribution;
    }

    public List<Map<String, Object>> getProgramRankings() {
        return programRankings;
    }

    public void setProgramRankings(List<Map<String, Object>> programRankings) {
        this.programRankings = programRankings;
    }
}
