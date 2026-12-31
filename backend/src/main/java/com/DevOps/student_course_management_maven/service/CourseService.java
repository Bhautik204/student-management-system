package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.exception.ResourceNotFoundException;
import com.DevOps.student_course_management_maven.model.Course;
import com.DevOps.student_course_management_maven.repository.CourseRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;

@Service
public class CourseService {

    private final CourseRepository repo;
    private final Counter createCounter;
    private final Counter updateCounter;
    private final Counter deleteCounter;

    public CourseService(CourseRepository repo, MeterRegistry registry) {
        this.repo = repo;
        this.createCounter = Counter.builder("custom.course.created")
                .description("Number of courses created")
                .register(registry);
        this.updateCounter = Counter.builder("custom.course.updated")
                .description("Number of courses updated")
                .register(registry);
        this.deleteCounter = Counter.builder("custom.course.deleted")
                .description("Number of courses deleted")
                .register(registry);
    }

    public List<Course> getAllCourses() {
        return repo.findAll();
    }

    public List<Course> getCourses(String department, String status) {
        boolean hasDept = department != null && !department.isBlank();
        boolean hasStatus = status != null && !status.isBlank();
        boolean isArchivedSearch = hasStatus && "ARCHIVED".equalsIgnoreCase(status);

        if (isArchivedSearch) {
            if (hasDept) {
                // In my repo, I might need findByDepartmentAndArchivedTrue,
                // but for now let's just use getArchivedCourses and filter or use repo
                return repo.findByDepartment_DeptNameIgnoreCase(department).stream()
                        .filter(Course::getArchived)
                        .toList();
            }
            return repo.findByArchivedTrue();
        }

        if (hasDept && hasStatus) {
            return repo.findByDepartment_DeptNameIgnoreCaseAndStatusIgnoreCase(department, status);
        } else if (hasDept) {
            return repo.findByDepartment_DeptNameIgnoreCaseAndArchivedFalse(department);
        } else if (hasStatus) {
            return repo.findByStatusIgnoreCaseAndArchivedFalse(status);
        } else {
            return repo.findByArchivedFalse();
        }
    }

    public List<Course> getArchivedCourses() {
        return repo.findByArchivedTrue();
    }

    public Page<Course> getAllCourses(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Course getCourseById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course", id));
    }

    public Course createCourse(Course course) {
        createCounter.increment();
        return repo.save(course);
    }

    public Course updateCourse(Long id, Course updatedCourse) {
        updateCounter.increment();
        Course existing = getCourseById(id);
        existing.setCourseCode(updatedCourse.getCourseCode());
        existing.setTitle(updatedCourse.getTitle());
        existing.setSubtitle(updatedCourse.getSubtitle());
        existing.setDepartment(updatedCourse.getDepartment());
        existing.setInstructorName(updatedCourse.getInstructorName());
        existing.setInstructorInitials(updatedCourse.getInstructorInitials());
        existing.setCredits(updatedCourse.getCredits());
        existing.setStatus(updatedCourse.getStatus());
        existing.setCapacity(updatedCourse.getCapacity());
        existing.setSchedule(updatedCourse.getSchedule());
        existing.setLocation(updatedCourse.getLocation());
        existing.setDescription(updatedCourse.getDescription());
        existing.setBannerGradient(updatedCourse.getBannerGradient());
        existing.setArchived(updatedCourse.getArchived());
        existing.setStartTime(updatedCourse.getStartTime());
        existing.setEndTime(updatedCourse.getEndTime());
        existing.setDaysOfWeek(updatedCourse.getDaysOfWeek());
        existing.setSyllabusJson(updatedCourse.getSyllabusJson());
        return repo.save(existing);
    }

    public void deleteCourse(Long id) {
        if (!repo.existsById(id)) {
            throw new ResourceNotFoundException("Course", id);
        }
        deleteCounter.increment();
        repo.deleteById(id);
    }

    public long countCourses() {
        return repo.count();
    }

    public List<Course> searchCourses(String keyword) {
        return repo.findByTitleContainingIgnoreCase(keyword);
    }

    public Page<Course> searchCourses(String keyword, Pageable pageable) {
        return repo.findByTitleContainingIgnoreCase(keyword, pageable);
    }
}
