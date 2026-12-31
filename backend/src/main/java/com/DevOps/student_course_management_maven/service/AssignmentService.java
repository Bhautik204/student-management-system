package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.model.Assignment;
import com.DevOps.student_course_management_maven.repository.AssignmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AssignmentService {
    private final AssignmentRepository repo;

    public AssignmentService(AssignmentRepository repo) {
        this.repo = repo;
    }

    public List<Assignment> getAssignmentsByStudent(Long studentId) {
        return repo.findByStudentId(studentId);
    }

    public List<Assignment> getAssignmentsByCourse(Long courseId) {
        return repo.findByCourseId(courseId);
    }

    public Assignment saveAssignment(Assignment assignment) {
        return repo.save(assignment);
    }
}
