package com.DevOps.student_course_management_maven.repository;

import com.DevOps.student_course_management_maven.model.Course;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {

    Optional<Course> findByCourseCode(String courseCode);

    List<Course> findByTitleContainingIgnoreCase(String keyword);

    Page<Course> findByTitleContainingIgnoreCase(String keyword, Pageable pageable);

    List<Course> findByArchivedFalse();

    List<Course> findByArchivedTrue();

    List<Course> findByDepartment_DeptNameIgnoreCase(String department);

    List<Course> findByStatusIgnoreCase(String status);

    List<Course> findByDepartment_DeptNameIgnoreCaseAndStatusIgnoreCase(String department, String status);

    List<Course> findByDepartment_DeptNameIgnoreCaseAndArchivedFalse(String department);

    List<Course> findByStatusIgnoreCaseAndArchivedFalse(String status);
}
