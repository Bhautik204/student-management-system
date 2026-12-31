package com.DevOps.student_course_management_maven.controller;

import com.DevOps.student_course_management_maven.dto.CourseRosterDTO;
import com.DevOps.student_course_management_maven.model.Faculty;
import com.DevOps.student_course_management_maven.service.FacultyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * FacultyController — Cross-role read access to instructor profiles.
 *
 * All authenticated users (Student, Faculty, Admin) can view faculty data.
 * Password field is excluded via @JsonIgnore on the entity.
 */
@RestController
@RequestMapping("/api/v1/faculty")
public class FacultyController {

    private final FacultyService facultyService;

    public FacultyController(FacultyService facultyService) {
        this.facultyService = facultyService;
    }

    @GetMapping
    public List<Faculty> getAllFaculty(@RequestParam(required = false) String search) {
        if (search != null && !search.isBlank()) {
            return facultyService.searchFaculty(search);
        }
        return facultyService.getAllFaculty();
    }

    @GetMapping("/{id}")
    public Faculty getFacultyById(@PathVariable Long id) {
        return facultyService.getFacultyById(id);
    }

    @GetMapping("/courses/{code}/roster")
    public ResponseEntity<CourseRosterDTO> getCourseRoster(@PathVariable String code) {
        return ResponseEntity.ok(facultyService.getCourseRoster(code));
    }
}
