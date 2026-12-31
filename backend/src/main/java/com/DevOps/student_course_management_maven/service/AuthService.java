package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.dto.LoginRequest;
import com.DevOps.student_course_management_maven.dto.LoginResponse;
import com.DevOps.student_course_management_maven.model.Admin;
import com.DevOps.student_course_management_maven.model.Faculty;
import com.DevOps.student_course_management_maven.model.Student;
import com.DevOps.student_course_management_maven.repository.AdminRepository;
import com.DevOps.student_course_management_maven.repository.FacultyRepository;
import com.DevOps.student_course_management_maven.repository.StudentRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

/**
 * Handles authentication logic for all roles (Student, Faculty, Admin).
 * Uses BCrypt password comparison instead of plaintext equals().
 */
@Service
public class AuthService {

    private final StudentRepository studentRepository;
    private final FacultyRepository facultyRepository;
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(StudentRepository studentRepository,
            FacultyRepository facultyRepository,
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {
        this.studentRepository = studentRepository;
        this.facultyRepository = facultyRepository;
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Authenticates a user by role, username, and password.
     *
     * @return LoginResponse on success, or null on failure.
     */
    public LoginResponse authenticate(LoginRequest request) {
        if ("Student".equalsIgnoreCase(request.getRole())) {
            Optional<Student> studentOpt = studentRepository.findByUsername(request.getUsername());
            if (studentOpt.isPresent()) {
                Student student = studentOpt.get();
                if (passwordEncoder.matches(request.getPassword(), student.getPassword())) {
                    String token = "mock_jwt_token_for_" + student.getUsername();
                    return new LoginResponse(token, "Student", student.getId());
                }
            }
        } else if ("Faculty".equalsIgnoreCase(request.getRole())) {
            Optional<Faculty> facultyOpt = facultyRepository.findByUsername(request.getUsername());
            if (facultyOpt.isPresent()) {
                Faculty faculty = facultyOpt.get();
                if (passwordEncoder.matches(request.getPassword(), faculty.getPassword())) {
                    String token = "mock_jwt_token_for_" + faculty.getUsername();
                    return new LoginResponse(token, "Faculty", faculty.getId());
                }
            }
        } else if ("Admin".equalsIgnoreCase(request.getRole())) {
            Optional<Admin> adminOpt = adminRepository.findByUsername(request.getUsername());
            if (adminOpt.isPresent()) {
                Admin admin = adminOpt.get();
                if (passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
                    String token = "mock_jwt_token_for_" + admin.getUsername();
                    return new LoginResponse(token, "Admin", admin.getId());
                }
            }
        }
        return null; // Authentication failed
    }
}
