package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.model.Course;
import com.DevOps.student_course_management_maven.model.Enrollment;
import com.DevOps.student_course_management_maven.model.Student;
import com.DevOps.student_course_management_maven.repository.CourseRepository;
import com.DevOps.student_course_management_maven.repository.EnrollmentRepository;
import com.DevOps.student_course_management_maven.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepo;
    @Mock
    private StudentRepository studentRepo;
    @Mock
    private CourseRepository courseRepo;

    @InjectMocks
    private EnrollmentService enrollmentService;

    private Student student;
    private Course course;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        student = new Student();
        student.setId(1L);
        student.setName("Test Student");

        course = new Course();
        course.setId(1L);
        course.setTitle("Test Course");
        course.setCapacity(50);
    }

    @Test
    void testEnrollStudent_Success() {
        when(enrollmentRepo.findByStudentIdAndCourseId(1L, 1L)).thenReturn(Optional.empty());
        when(studentRepo.findById(1L)).thenReturn(Optional.of(student));
        when(courseRepo.findById(1L)).thenReturn(Optional.of(course));
        when(enrollmentRepo.save(any(Enrollment.class))).thenAnswer(i -> i.getArguments()[0]);

        Enrollment enrollment = enrollmentService.enrollStudent(1L, 1L);

        assertNotNull(enrollment);
        assertEquals(student, enrollment.getStudent());
        assertEquals(course, enrollment.getCourse());
        assertEquals("N/A", enrollment.getGrade()); // Requirement: defaults to N/A
        assertNotNull(enrollment.getEnrollmentDate()); // Requirement: date is recorded
        verify(enrollmentRepo, times(1)).save(any(Enrollment.class));
    }

    @Test
    void testEnrollStudent_AlreadyEnrolled() {
        when(enrollmentRepo.findByStudentIdAndCourseId(1L, 1L)).thenReturn(Optional.of(new Enrollment()));

        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            enrollmentService.enrollStudent(1L, 1L);
        });

        assertEquals("Student is already enrolled in this course", exception.getMessage());
        verify(enrollmentRepo, never()).save(any(Enrollment.class));
    }

    @Test
    void testEnrollStudent_CourseFull() {
        course.setCapacity(0); // Make course full
        when(enrollmentRepo.findByStudentIdAndCourseId(1L, 1L)).thenReturn(Optional.empty());
        when(studentRepo.findById(1L)).thenReturn(Optional.of(student));
        when(courseRepo.findById(1L)).thenReturn(Optional.of(course));

        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            enrollmentService.enrollStudent(1L, 1L);
        });

        assertEquals("Course is full", exception.getMessage());
        verify(enrollmentRepo, never()).save(any(Enrollment.class));
    }
}
