package com.DevOps.student_course_management_maven.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "courses")
@com.fasterxml.jackson.annotation.JsonIgnoreProperties({ "hibernateLazyInitializer", "handler" })
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String courseCode; // e.g., "CS-101"

    @NotBlank(message = "Title is required")
    private String title;

    private String subtitle;
    private String instructorName; // Changed from instructor per snippet
    private String instructorInitials;
    private Double credits;
    private String status; // Active, Full, Upcoming, etc.
    private Boolean archived = false;

    // Structured schedule for grid view
    private String startTime;
    private String endTime;
    private String daysOfWeek;

    private Integer capacity = 150;
    private String schedule;
    private String location;

    @Column(length = 2000)
    private String description;

    private String bannerGradient;
    private Integer updatedDaysAgo;

    @Column(columnDefinition = "TEXT")
    private String syllabusJson;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Enrollment> enrollments = new HashSet<>();

    // Calculated field for UI
    public Integer getEnrolled() {
        return (enrollments != null) ? (int) enrollments.stream()
                .filter(e -> "APPROVED".equalsIgnoreCase(e.getEnrollmentStatus()))
                .count() : 0;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCourseCode() {
        return courseCode;
    }

    public void setCourseCode(String courseCode) {
        this.courseCode = courseCode;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSubtitle() {
        return subtitle;
    }

    public void setSubtitle(String subtitle) {
        this.subtitle = subtitle;
    }

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "deptId")
    private Department department;

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public String getInstructorName() {
        return instructorName;
    }

    public void setInstructorName(String instructorName) {
        this.instructorName = instructorName;
    }

    public String getInstructorInitials() {
        return instructorInitials;
    }

    public void setInstructorInitials(String instructorInitials) {
        this.instructorInitials = instructorInitials;
    }

    public Double getCredits() {
        return credits;
    }

    public void setCredits(Double credits) {
        this.credits = credits;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getCapacity() {
        return capacity;
    }

    public void setCapacity(Integer capacity) {
        this.capacity = capacity;
    }

    public String getSchedule() {
        return schedule;
    }

    public void setSchedule(String schedule) {
        this.schedule = schedule;
    }

    public Boolean getArchived() {
        return archived;
    }

    public void setArchived(Boolean archived) {
        this.archived = archived;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getDaysOfWeek() {
        return daysOfWeek;
    }

    public void setDaysOfWeek(String daysOfWeek) {
        this.daysOfWeek = daysOfWeek;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBannerGradient() {
        return bannerGradient;
    }

    public void setBannerGradient(String bannerGradient) {
        this.bannerGradient = bannerGradient;
    }

    public Integer getUpdatedDaysAgo() {
        return updatedDaysAgo;
    }

    public void setUpdatedDaysAgo(Integer updatedDaysAgo) {
        this.updatedDaysAgo = updatedDaysAgo;
    }

    public Set<Enrollment> getEnrollments() {
        return enrollments;
    }

    public void setEnrollments(Set<Enrollment> enrollments) {
        this.enrollments = enrollments;
    }

    public String getSyllabusJson() {
        return syllabusJson;
    }

    public void setSyllabusJson(String syllabusJson) {
        this.syllabusJson = syllabusJson;
    }
}
