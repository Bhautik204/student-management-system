package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.model.Course;
import com.DevOps.student_course_management_maven.repository.CourseRepository;
import com.DevOps.student_course_management_maven.repository.StudentRepository;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.simple.SimpleMeterRegistry;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("CourseService Tests")
class CourseServiceTest {

    @Mock
    private CourseRepository repo;

    @Mock
    private StudentRepository studentRepo;

    private CourseService service;
    private MeterRegistry registry;

    @BeforeEach
    void setUp() {
        registry = new SimpleMeterRegistry();
        service = new CourseService(repo, registry);
    }

    private Course createCourse(Long id, String title, String description) {
        Course c = new Course();
        c.setId(id);
        c.setTitle(title);
        c.setDescription(description);
        return c;
    }

    @Nested
    @DisplayName("getAllCourses")
    class GetAllCourses {
        @Test
        @DisplayName("should return all courses")
        void shouldReturnAllCourses() {
            List<Course> courses = List.of(
                    createCourse(1L, "Java 101", "Intro"),
                    createCourse(2L, "Spring Boot", "REST"));
            when(repo.findAll()).thenReturn(courses);

            List<Course> result = service.getAllCourses();

            assertEquals(2, result.size());
            assertEquals("Java 101", result.get(0).getTitle());
        }
    }

    @Nested
    @DisplayName("getCourseById")
    class GetCourseById {
        @Test
        @DisplayName("should return course when found")
        void shouldReturnCourseWhenFound() {
            Course course = createCourse(1L, "Java 101", "Intro");
            when(repo.findById(1L)).thenReturn(Optional.of(course));

            Course result = service.getCourseById(1L);

            assertNotNull(result);
            assertEquals("Java 101", result.getTitle());
        }

        @Test
        @DisplayName("should throw when course not found")
        void shouldThrowWhenNotFound() {
            when(repo.findById(99L)).thenReturn(Optional.empty());

            assertThrows(RuntimeException.class, () -> service.getCourseById(99L));
        }
    }

    @Nested
    @DisplayName("createCourse")
    class CreateCourse {
        @Test
        @DisplayName("should save course")
        void shouldSaveCourse() {
            Course course = createCourse(null, "DevOps", "CI/CD");
            Course saved = createCourse(3L, "DevOps", "CI/CD");
            when(repo.save(course)).thenReturn(saved);

            Course result = service.createCourse(course);

            assertEquals(3L, result.getId());
            assertEquals("DevOps", result.getTitle());
        }
    }

    @Nested
    @DisplayName("updateCourse")
    class UpdateCourse {
        @Test
        @DisplayName("should update existing course")
        void shouldUpdateExistingCourse() {
            Course existing = createCourse(1L, "Java 101", "Intro");
            Course updated = createCourse(null, "Java Advanced", "Advanced");
            when(repo.findById(1L)).thenReturn(Optional.of(existing));
            when(repo.save(any(Course.class))).thenReturn(existing);

            Course result = service.updateCourse(1L, updated);

            assertEquals("Java Advanced", result.getTitle());
            verify(repo).save(existing);
        }
    }

    @Nested
    @DisplayName("deleteCourse")
    class DeleteCourse {
        @Test
        @DisplayName("should call deleteById")
        void shouldDeleteCourse() {
            when(repo.existsById(1L)).thenReturn(true);
            doNothing().when(repo).deleteById(1L);
            service.deleteCourse(1L);
            verify(repo).deleteById(1L);
        }
    }
}
