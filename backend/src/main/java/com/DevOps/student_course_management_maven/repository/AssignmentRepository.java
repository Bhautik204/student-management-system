package com.DevOps.student_course_management_maven.repository;

import com.DevOps.student_course_management_maven.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByStudentId(Long studentId);

    List<Assignment> findByCourseId(Long courseId);
}
