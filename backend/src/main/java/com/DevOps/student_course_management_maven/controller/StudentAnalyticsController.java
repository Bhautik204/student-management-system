package com.DevOps.student_course_management_maven.controller;

import com.DevOps.student_course_management_maven.dto.StudentAnalyticsDTO;
import com.DevOps.student_course_management_maven.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/students")
public class StudentAnalyticsController {

    private final StudentService studentService;

    public StudentAnalyticsController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/{id}/analytics")
    public ResponseEntity<StudentAnalyticsDTO> getStudentAnalytics(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentAnalytics(id));
    }
}
