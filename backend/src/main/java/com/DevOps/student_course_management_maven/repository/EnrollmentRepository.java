package com.DevOps.student_course_management_maven.repository;

import com.DevOps.student_course_management_maven.model.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    Optional<Enrollment> findByStudentIdAndCourseId(Long studentId, Long courseId);

    List<Enrollment> findByStudentId(Long studentId);

    List<Enrollment> findByEnrollmentStatus(String enrollmentStatus);

    List<Enrollment> findTop10ByOrderByEnrollmentDateDesc();
}
