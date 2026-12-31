package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.dto.CourseRosterDTO;
import com.DevOps.student_course_management_maven.exception.ResourceNotFoundException;
import com.DevOps.student_course_management_maven.model.Course;
import com.DevOps.student_course_management_maven.model.Faculty;
import com.DevOps.student_course_management_maven.repository.CourseRepository;
import com.DevOps.student_course_management_maven.repository.FacultyRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for Faculty — provides proper separation of concerns.
 */
@Service
public class FacultyService {

    private final FacultyRepository facultyRepository;
    private final CourseRepository courseRepository;

    public FacultyService(FacultyRepository facultyRepository, CourseRepository courseRepository) {
        this.facultyRepository = facultyRepository;
        this.courseRepository = courseRepository;
    }

    public List<Faculty> getAllFaculty() {
        return facultyRepository.findAll();
    }

    public Faculty getFacultyById(Long id) {
        return facultyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Faculty", id));
    }

    public List<Faculty> searchFaculty(String keyword) {
        return facultyRepository.findByNameContainingIgnoreCase(keyword);
    }

    public CourseRosterDTO getCourseRoster(String courseCode) {
        Course course = courseRepository.findByCourseCode(courseCode)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with code: " + courseCode));

        CourseRosterDTO dto = new CourseRosterDTO();
        dto.setCourseCode(courseCode);
        dto.setGradeOptions(List.of("A", "B", "C", "D", "F", "W", "I"));

        List<CourseRosterDTO.StudentRosterItemDTO> roster = course.getEnrollments().stream()
                .map(e -> {
                    CourseRosterDTO.StudentRosterItemDTO item = new CourseRosterDTO.StudentRosterItemDTO();
                    item.setId(String.valueOf(e.getStudent().getId()));
                    item.setName(e.getStudent().getName());
                    item.setMajor(e.getStudent().getMajor());
                    item.setAttendance(e.getAttendanceRate());
                    item.setFinalGrade(e.getGrade());
                    return item;
                }).collect(Collectors.toList());

        dto.setStudents(roster);
        return dto;
    }
}
