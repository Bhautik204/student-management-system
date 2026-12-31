package com.DevOps.student_course_management_maven.controller;

import com.DevOps.student_course_management_maven.dto.CourseDTO;
import com.DevOps.student_course_management_maven.dto.EnrollmentDTO;
import com.DevOps.student_course_management_maven.dto.StudentDTO;
import com.DevOps.student_course_management_maven.model.Course;
import com.DevOps.student_course_management_maven.model.Enrollment;
import com.DevOps.student_course_management_maven.model.Student;
import com.DevOps.student_course_management_maven.service.EnrollmentService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @GetMapping
    public List<EnrollmentDTO> getAllEnrollments() {
        return enrollmentService.getAllEnrollments().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/student/{studentId}")
    public List<EnrollmentDTO> getEnrollmentsByStudentId(@PathVariable Long studentId) {
        return enrollmentService.getEnrollmentsByStudentId(studentId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @PostMapping("/{studentId}/{courseId}")
    @ResponseStatus(HttpStatus.CREATED)
    public EnrollmentDTO enrollStudent(@PathVariable Long studentId, @PathVariable Long courseId) {
        Enrollment enrollment = enrollmentService.enrollStudent(studentId, courseId);
        return convertToDTO(enrollment);
    }

    @PatchMapping("/{id}/status")
    public EnrollmentDTO updateStatus(@PathVariable Long id, @RequestParam String status) {
        Enrollment enrollment = enrollmentService.updateStatus(id, status);
        return convertToDTO(enrollment);
    }

    @PatchMapping("/{id}/grade")
    public EnrollmentDTO updateGrade(@PathVariable Long id, @RequestParam String grade) {
        Enrollment enrollment = enrollmentService.updateGrade(id, grade);
        return convertToDTO(enrollment);
    }

    @PatchMapping("/{id}/attendance")
    public EnrollmentDTO updateAttendance(@PathVariable Long id, @RequestParam Double attendanceRate) {
        Enrollment enrollment = enrollmentService.updateAttendance(id, attendanceRate);
        return convertToDTO(enrollment);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void cancelEnrollment(@PathVariable Long id) {
        enrollmentService.cancelEnrollment(id);
    }

    // Helper mapping methods
    private EnrollmentDTO convertToDTO(Enrollment enrollment) {
        EnrollmentDTO dto = new EnrollmentDTO();
        dto.setId(enrollment.getId());
        dto.setGrade(enrollment.getGrade());
        dto.setEnrollmentStatus(enrollment.getEnrollmentStatus());
        dto.setEnrollmentDate(enrollment.getEnrollmentDate());
        dto.setStudent(convertToDTO(enrollment.getStudent()));
        dto.setCourse(convertToDTO(enrollment.getCourse()));
        return dto;
    }

    private StudentDTO convertToDTO(Student student) {
        StudentDTO dto = new StudentDTO();
        dto.setId(student.getId());
        dto.setName(student.getName());
        dto.setEmail(student.getEmail());
        dto.setUsername(student.getUsername());
        dto.setDepartment(student.getDepartment() != null ? student.getDepartment().getDeptName() : "N/A");
        dto.setDob(student.getDob());
        dto.setAddress(student.getAddress());
        dto.setContactNo(student.getContactNo());
        return dto;
    }

    private CourseDTO convertToDTO(Course course) {
        CourseDTO dto = new CourseDTO();
        dto.setId(course.getId());
        dto.setCourseCode(course.getCourseCode());
        dto.setTitle(course.getTitle());
        dto.setSubtitle(course.getSubtitle());
        dto.setDepartment(course.getDepartment() != null ? course.getDepartment().getDeptName() : "N/A");
        dto.setInstructorName(course.getInstructorName());
        dto.setInstructorInitials(course.getInstructorInitials());
        dto.setCredits(course.getCredits());
        dto.setStatus(course.getStatus());
        dto.setEnrolled(course.getEnrolled());
        dto.setCapacity(course.getCapacity());
        dto.setSchedule(course.getSchedule());
        dto.setLocation(course.getLocation());
        dto.setDescription(course.getDescription());
        dto.setBannerGradient(course.getBannerGradient());
        return dto;
    }
}
