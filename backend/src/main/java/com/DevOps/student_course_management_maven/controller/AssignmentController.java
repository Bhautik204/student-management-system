package com.DevOps.student_course_management_maven.controller;

import com.DevOps.student_course_management_maven.model.Assignment;
import com.DevOps.student_course_management_maven.service.AssignmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/assignments")
public class AssignmentController {

    private final AssignmentService service;

    public AssignmentController(AssignmentService service) {
        this.service = service;
    }

    @GetMapping("/student/{studentId}")
    public List<Assignment> getAssignmentsByStudent(@PathVariable Long studentId) {
        return service.getAssignmentsByStudent(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Assignment> getAssignmentsByCourse(@PathVariable Long courseId) {
        return service.getAssignmentsByCourse(courseId);
    }

    @PostMapping
    public Assignment createAssignment(@RequestBody Assignment assignment) {
        return service.saveAssignment(assignment);
    }
}
