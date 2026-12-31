package com.DevOps.student_course_management_maven.dto;

import java.util.List;

public class TranscriptDTO {
    private Long studentId;
    private String studentName;
    private Double cumulativeGpa;
    private Integer totalCredits;
    private List<SemesterTranscriptDTO> semesters;

    public static class SemesterTranscriptDTO {
        private String semester;
        private Integer year;
        private Double semesterGpa;
        private Integer semesterCredits;
        private List<CourseGradeDTO> courses;

        // Getters and Setters
        public String getSemester() {
            return semester;
        }

        public void setSemester(String semester) {
            this.semester = semester;
        }

        public Integer getYear() {
            return year;
        }

        public void setYear(Integer year) {
            this.year = year;
        }

        public Double getSemesterGpa() {
            return semesterGpa;
        }

        public void setSemesterGpa(Double semesterGpa) {
            this.semesterGpa = semesterGpa;
        }

        public Integer getSemesterCredits() {
            return semesterCredits;
        }

        public void setSemesterCredits(Integer semesterCredits) {
            this.semesterCredits = semesterCredits;
        }

        public List<CourseGradeDTO> getCourses() {
            return courses;
        }

        public void setCourses(List<CourseGradeDTO> courses) {
            this.courses = courses;
        }
    }

    public static class CourseGradeDTO {
        private String courseCode;
        private String title;
        private Double credits;
        private String grade;

        // Getters and Setters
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

        public Double getCredits() {
            return credits;
        }

        public void setCredits(Double credits) {
            this.credits = credits;
        }

        public String getGrade() {
            return grade;
        }

        public void setGrade(String grade) {
            this.grade = grade;
        }
    }

    // Getters and Setters for TranscriptDTO
    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public Double getCumulativeGpa() {
        return cumulativeGpa;
    }

    public void setCumulativeGpa(Double cumulativeGpa) {
        this.cumulativeGpa = cumulativeGpa;
    }

    public Integer getTotalCredits() {
        return totalCredits;
    }

    public void setTotalCredits(Integer totalCredits) {
        this.totalCredits = totalCredits;
    }

    public List<SemesterTranscriptDTO> getSemesters() {
        return semesters;
    }

    public void setSemesters(List<SemesterTranscriptDTO> semesters) {
        this.semesters = semesters;
    }
}
