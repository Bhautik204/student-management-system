package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.dto.AdminStatsDTO;
import com.DevOps.student_course_management_maven.exception.BusinessRuleException;
import com.DevOps.student_course_management_maven.exception.ResourceNotFoundException;
import com.DevOps.student_course_management_maven.model.Enrollment;
import com.DevOps.student_course_management_maven.repository.CourseRepository;
import com.DevOps.student_course_management_maven.repository.EnrollmentRepository;
import com.DevOps.student_course_management_maven.repository.FacultyRepository;
import com.DevOps.student_course_management_maven.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
public class AdminService {

    private static final Set<String> VALID_STATUSES = Set.of("PENDING", "APPROVED", "REJECTED");

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final FacultyRepository facultyRepository;
    private final EnrollmentRepository enrollmentRepository;

    public AdminService(StudentRepository studentRepository, CourseRepository courseRepository,
            FacultyRepository facultyRepository, EnrollmentRepository enrollmentRepository) {
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
        this.facultyRepository = facultyRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    public Map<String, Object> getSystemStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentRepository.count());
        stats.put("totalCourses", courseRepository.count());
        stats.put("totalFaculty", facultyRepository.count());

        long pendingEnrolls = enrollmentRepository.findByEnrollmentStatus("PENDING").size();
        stats.put("pendingActions", pendingEnrolls);
        return stats;
    }

    public AdminStatsDTO getAdminStats() {
        AdminStatsDTO dto = new AdminStatsDTO();
        dto.setTotalStudents(studentRepository.count());
        dto.setTotalFaculty(facultyRepository.count());
        dto.setTotalCourses(courseRepository.count());
        long pending = enrollmentRepository.findByEnrollmentStatus("PENDING").size();
        dto.setPendingActions(pending);

        // Dynamic Revenue
        double revenue = enrollmentRepository.findByEnrollmentStatus("APPROVED").stream()
                .mapToDouble(e -> (e.getCourse() != null) ? e.getCourse().getCredits() * 500 : 0.0)
                .sum();
        dto.setMonthlyRevenue(revenue);

        // Dynamic Enrollment Growth (Last 3 months)
        List<Map<String, Object>> growth = new ArrayList<>();
        java.time.LocalDate now = java.time.LocalDate.now();
        for (int i = 2; i >= 0; i--) {
            java.time.Month month = now.minusMonths(i).getMonth();
            String monthName = month.getDisplayName(java.time.format.TextStyle.SHORT, Locale.ENGLISH);
            long count = enrollmentRepository.findAll().stream()
                    .filter(e -> e.getEnrollmentDate() != null && e.getEnrollmentDate().getMonth() == month)
                    .count();
            growth.add(Map.of("name", monthName, "value", count));
        }
        dto.setEnrollmentGrowth(growth);

        // Recent Activities
        List<Map<String, Object>> activities = new ArrayList<>();
        enrollmentRepository.findTop10ByOrderByEnrollmentDateDesc().forEach(e -> {
            Map<String, Object> act = new HashMap<>();
            act.put("id", e.getId());
            act.put("entity", e.getStudent().getName());
            act.put("activity", "Enrolled in " + e.getCourse().getTitle());
            act.put("status", "COMPLETED");
            act.put("date", "Just Now");
            activities.add(act);
        });
        dto.setRecentActivities(activities);

        return dto;
    }

    @Transactional
    public Enrollment updateEnrollmentStatus(Long id, String status) {
        if (!VALID_STATUSES.contains(status)) {
            throw new BusinessRuleException(
                    "Invalid enrollment status: '" + status + "'. Allowed values: " + VALID_STATUSES);
        }
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment", id));
        enrollment.setEnrollmentStatus(status);
        return enrollmentRepository.save(enrollment);
    }
}
