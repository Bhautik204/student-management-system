package com.DevOps.student_course_management_maven.dto;

import java.util.List;

public class CourseRosterDTO {
    private String courseCode;
    private List<StudentRosterItemDTO> students;
    private List<String> gradeOptions;

    public static class StudentRosterItemDTO {
        private String id;
        private String name;
        private String major;
        private Double attendance;
        private String midtermGrade;
        private String finalGrade;

        // Getters and Setters
        public String getId() {
            return id;
        }

        public void setId(String id) {
            this.id = id;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getMajor() {
            return major;
        }

        public void setMajor(String major) {
            this.major = major;
        }

        public Double getAttendance() {
            return attendance;
        }

        public void setAttendance(Double attendance) {
            this.attendance = attendance;
        }

        public String getMidtermGrade() {
            return midtermGrade;
        }

        public void setMidtermGrade(String midtermGrade) {
            this.midtermGrade = midtermGrade;
        }

        public String getFinalGrade() {
            return finalGrade;
        }

        public void setFinalGrade(String finalGrade) {
            this.finalGrade = finalGrade;
        }
    }

    // Getters and Setters
    public String getCourseCode() {
        return courseCode;
    }

    public void setCourseCode(String courseCode) {
        this.courseCode = courseCode;
    }

    public List<StudentRosterItemDTO> getStudents() {
        return students;
    }

    public void setStudents(List<StudentRosterItemDTO> students) {
        this.students = students;
    }

    public List<String> getGradeOptions() {
        return gradeOptions;
    }

    public void setGradeOptions(List<String> gradeOptions) {
        this.gradeOptions = gradeOptions;
    }
}
