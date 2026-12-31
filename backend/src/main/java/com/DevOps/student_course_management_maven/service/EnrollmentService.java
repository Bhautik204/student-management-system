package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.exception.BusinessRuleException;
import com.DevOps.student_course_management_maven.exception.ResourceNotFoundException;
import com.DevOps.student_course_management_maven.model.Course;
import com.DevOps.student_course_management_maven.model.Enrollment;
import com.DevOps.student_course_management_maven.model.Student;
import com.DevOps.student_course_management_maven.repository.CourseRepository;
import com.DevOps.student_course_management_maven.repository.EnrollmentRepository;
import com.DevOps.student_course_management_maven.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Service
public class EnrollmentService {

    private static final Set<String> VALID_GRADES = Set.of(
            "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "F", "N/A", "PENDING");

    private final EnrollmentRepository enrollmentRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository,
            StudentRepository studentRepository,
            CourseRepository courseRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    @Transactional(readOnly = true)
    public List<Enrollment> getAllEnrollments() {
        return enrollmentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Enrollment> getEnrollmentsByStudentId(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId);
    }

    @Transactional(readOnly = true)
    public List<Enrollment> getEnrollmentsByStatus(String status) {
        return enrollmentRepository.findByEnrollmentStatus(status);
    }

    @Transactional
    public Enrollment enrollStudent(Long studentId, Long courseId) {
        if (enrollmentRepository.findByStudentIdAndCourseId(studentId, courseId).isPresent()) {
            throw new BusinessRuleException("Student is already enrolled in this course");
        }

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student", studentId));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));

        if (course.getEnrolled() >= course.getCapacity()) {
            throw new BusinessRuleException("Course is full");
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setEnrollmentDate(LocalDateTime.now());
        enrollment.setGrade("N/A");
        enrollment.setEnrollmentStatus("PENDING");

        return enrollmentRepository.save(enrollment);
    }

    @Transactional
    public Enrollment updateStatus(Long enrollmentId, String status) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment", enrollmentId));

        String oldStatus = enrollment.getEnrollmentStatus();
        enrollment.setEnrollmentStatus(status);

        if ("APPROVED".equalsIgnoreCase(status) && !"APPROVED".equalsIgnoreCase(oldStatus)) {
            Course course = enrollment.getCourse();
            if (course.getEnrolled() >= course.getCapacity()) {
                throw new BusinessRuleException("Course capacity reached. Cannot approve enrollment.");
            }
        }

        return enrollmentRepository.save(enrollment);
    }

    @Transactional
    public Enrollment updateGrade(Long enrollmentId, String grade) {
        if (!VALID_GRADES.contains(grade)) {
            throw new BusinessRuleException(
                    "Invalid grade: '" + grade + "'. Allowed values: " + VALID_GRADES);
        }
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment", enrollmentId));
        enrollment.setGrade(grade);

        Enrollment saved = enrollmentRepository.save(enrollment);
        recalculateStudentGPA(enrollment.getStudent());
        return saved;
    }

    private void recalculateStudentGPA(Student student) {
        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(student.getId());
        double totalPoints = 0;
        double totalCredits = 0;

        for (Enrollment e : enrollments) {
            if ("APPROVED".equalsIgnoreCase(e.getEnrollmentStatus()) && !"N/A".equals(e.getGrade())
                    && !"PENDING".equals(e.getGrade())) {
                double gradePoints = convertGradeToPoints(e.getGrade());
                double credits = (e.getCourse() != null) ? e.getCourse().getCredits() : 3.0;
                totalPoints += (gradePoints * credits);
                totalCredits += credits;
            }
        }

        if (totalCredits > 0) {
            student.setGpa(Math.round((totalPoints / totalCredits) * 100.0) / 100.0);
            student.setCreditsCompleted((int) totalCredits);
        } else {
            student.setGpa(0.0);
            student.setCreditsCompleted(0);
        }
        studentRepository.save(student);
    }

    private double convertGradeToPoints(String grade) {
        return switch (grade) {
            case "A" -> 4.0;
            case "A-" -> 3.7;
            case "B+" -> 3.3;
            case "B" -> 3.0;
            case "B-" -> 2.7;
            case "C+" -> 2.3;
            case "C" -> 2.0;
            case "C-" -> 1.7;
            case "D+" -> 1.3;
            case "D" -> 1.0;
            default -> 0.0;
        };
    }

    @Transactional
    public Enrollment updateAttendance(Long enrollmentId, Double attendanceRate) {
        if (attendanceRate < 0 || attendanceRate > 100) {
            throw new BusinessRuleException("Attendance rate must be between 0 and 100");
        }
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment", enrollmentId));
        enrollment.setAttendanceRate(attendanceRate);
        return enrollmentRepository.save(enrollment);
    }

    public void cancelEnrollment(Long enrollmentId) {
        if (!enrollmentRepository.existsById(enrollmentId)) {
            throw new ResourceNotFoundException("Enrollment", enrollmentId);
        }
        enrollmentRepository.deleteById(enrollmentId);
    }
}
