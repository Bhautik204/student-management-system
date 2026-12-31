package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.model.Student;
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
@DisplayName("StudentService Tests")
class StudentServiceTest {

    @Mock
    private StudentRepository repo;

    private StudentService service;
    private MeterRegistry registry;

    @BeforeEach
    void setUp() {
        registry = new SimpleMeterRegistry();
        service = new StudentService(repo, registry);
    }

    private Student createStudent(Long id, String name, String email) {
        Student s = new Student();
        s.setId(id);
        s.setName(name);
        s.setEmail(email);
        return s;
    }

    @Nested
    @DisplayName("getAllStudents")
    class GetAllStudents {
        @Test
        @DisplayName("should return all students")
        void shouldReturnAllStudents() {
            List<Student> students = List.of(
                    createStudent(1L, "Alice Johnson", "alice@test.com"),
                    createStudent(2L, "Bob Smith", "bob@test.com"));
            when(repo.findAll()).thenReturn(students);

            List<Student> result = service.getAllStudents();

            assertEquals(2, result.size());
            assertEquals("Alice Johnson", result.get(0).getName());
        }
    }

    @Nested
    @DisplayName("getStudentById")
    class GetStudentById {
        @Test
        @DisplayName("should return student when found")
        void shouldReturnStudentWhenFound() {
            Student student = createStudent(1L, "Alice Johnson", "alice@test.com");
            when(repo.findById(1L)).thenReturn(Optional.of(student));

            Student result = service.getStudentById(1L);

            assertNotNull(result);
            assertEquals("Alice Johnson", result.getName());
        }
    }

    @Nested
    @DisplayName("createStudent")
    class CreateStudent {
        @Test
        @DisplayName("should save student")
        void shouldSaveStudent() {
            Student student = createStudent(null, "Charlie Brown", "charlie@test.com");
            Student saved = createStudent(3L, "Charlie Brown", "charlie@test.com");
            when(repo.save(student)).thenReturn(saved);

            Student result = service.createStudent(student);

            assertEquals(3L, result.getId());
            assertEquals("Charlie Brown", result.getName());
        }
    }

    @Nested
    @DisplayName("updateStudent")
    class UpdateStudent {
        @Test
        @DisplayName("should update name and email")
        void shouldUpdateExistingStudent() {
            Student existing = createStudent(1L, "Alice Johnson", "alice@test.com");
            Student updated = createStudent(null, "Alice Updated", "alice.updated@test.com");
            when(repo.findById(1L)).thenReturn(Optional.of(existing));
            when(repo.save(any(Student.class))).thenReturn(existing);

            Student result = service.updateStudent(1L, updated);

            assertEquals("Alice Updated", result.getName());
            assertEquals("alice.updated@test.com", result.getEmail());
            verify(repo).save(existing);
        }
    }
}
