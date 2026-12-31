package com.DevOps.student_course_management_maven.repository;

import com.DevOps.student_course_management_maven.model.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface FacultyRepository extends JpaRepository<Faculty, Long> {
    Optional<Faculty> findByUsername(String username);

    java.util.List<Faculty> findByNameContainingIgnoreCase(String keyword);
}
