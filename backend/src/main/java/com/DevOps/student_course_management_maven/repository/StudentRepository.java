package com.DevOps.student_course_management_maven.repository;

import com.DevOps.student_course_management_maven.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByNameContainingIgnoreCase(String keyword);

    Page<Student> findByNameContainingIgnoreCase(String keyword, Pageable pageable);

    java.util.Optional<Student> findByUsername(String username);
}
