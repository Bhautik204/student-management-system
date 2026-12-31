package com.DevOps.student_course_management_maven.controller;

import com.DevOps.student_course_management_maven.model.Enrollment;
import com.DevOps.student_course_management_maven.service.AdminService;
import com.DevOps.student_course_management_maven.service.EnrollmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final AdminService adminService;
    private final EnrollmentService enrollmentService;

    public AdminController(AdminService adminService, EnrollmentService enrollmentService) {
        this.adminService = adminService;
        this.enrollmentService = enrollmentService;
    }

    @GetMapping("/stats")
    public com.DevOps.student_course_management_maven.dto.AdminStatsDTO getAdminStats() {
        return adminService.getAdminStats();
    }

    @GetMapping("/enrollments/pending")
    public List<Enrollment> getPendingEnrollments() {
        return enrollmentService.getEnrollmentsByStatus("PENDING");
    }

    @PatchMapping("/enrollments/{id}/status")
    public Enrollment updateEnrollmentStatus(@PathVariable Long id, @RequestParam String status) {
        return enrollmentService.updateStatus(id, status);
    }
}
