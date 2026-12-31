package com.DevOps.student_course_management_maven.service;

import com.DevOps.student_course_management_maven.dto.StudentAnalyticsDTO;
import com.DevOps.student_course_management_maven.dto.TranscriptDTO;
import com.DevOps.student_course_management_maven.model.Enrollment;
import com.DevOps.student_course_management_maven.exception.ResourceNotFoundException;
import com.DevOps.student_course_management_maven.model.Student;
import com.DevOps.student_course_management_maven.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.*;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;

@Service
public class StudentService {

    private final StudentRepository repo;
    private final Counter createCounter;
    private final Counter updateCounter;
    private final Counter deleteCounter;

    public StudentService(StudentRepository repo, MeterRegistry registry) {
        this.repo = repo;
        this.createCounter = Counter.builder("custom.student.created")
                .description("Number of students created")
                .register(registry);
        this.updateCounter = Counter.builder("custom.student.updated")
                .description("Number of students updated")
                .register(registry);
        this.deleteCounter = Counter.builder("custom.student.deleted")
                .description("Number of students deleted")
                .register(registry);
    }

    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    public Page<Student> getAllStudents(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Student getStudentById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student", id));
    }

    public Student createStudent(Student student) {
        createCounter.increment();
        return repo.save(student);
    }

    public Student updateStudent(Long id, Student updatedStudent) {
        updateCounter.increment();
        Student existing = getStudentById(id);
        existing.setName(updatedStudent.getName());
        existing.setEmail(updatedStudent.getEmail());
        existing.setDepartment(updatedStudent.getDepartment());
        return repo.save(existing);
    }

    public void deleteStudent(Long id) {
        if (!repo.existsById(id)) {
            throw new ResourceNotFoundException("Student", id);
        }
        deleteCounter.increment();
        repo.deleteById(id);
    }

    public long countStudents() {
        return repo.count();
    }

    public List<Student> searchStudents(String keyword) {
        return repo.findByNameContainingIgnoreCase(keyword);
    }

    public Page<Student> searchStudents(String keyword, Pageable pageable) {
        return repo.findByNameContainingIgnoreCase(keyword, pageable);
    }

    public StudentAnalyticsDTO getStudentAnalytics(Long id) {
        Student student = getStudentById(id);
        StudentAnalyticsDTO dto = new StudentAnalyticsDTO();

        Map<String, Object> info = new HashMap<>();
        info.put("id", student.getId());
        info.put("name", student.getName());
        info.put("gpa", student.getGpa());
        info.put("credits", student.getCreditsCompleted());
        info.put("retentionRate", student.getRetentionRate());
        dto.setStudentInfo(info);

        // Dynamic Grade Distribution
        Map<String, Integer> dist = new HashMap<>();
        student.getEnrollments().forEach(e -> {
            String g = e.getGrade();
            if (g != null && !"N/A".equals(g) && !"PENDING".equals(g)) {
                dist.put(g, dist.getOrDefault(g, 0) + 1);
            }
        });
        dto.setGradeDistribution(dist);

        // Dynamic Enrollment Trends (last 3 months)
        List<Map<String, Object>> trends = new ArrayList<>();
        java.time.Month currentMonth = java.time.LocalDate.now().getMonth();
        for (int i = 2; i >= 0; i--) {
            java.time.Month m = currentMonth.minus(i);
            long count = student.getEnrollments().stream()
                    .filter(e -> e.getEnrollmentDate() != null && e.getEnrollmentDate().getMonth() == m)
                    .count();
            trends.add(
                    Map.of("name", m.getDisplayName(java.time.format.TextStyle.SHORT, Locale.ENGLISH), "value", count));
        }
        dto.setEnrollmentTrends(trends);

        // Graduation by Dept (Total capacity used by dept)
        dto.setGraduationByDept(List.of(
                Map.of("dept", student.getDepartment() != null ? student.getDepartment() : "General", "value",
                        student.getCreditsCompleted())));

        return dto;
    }

    public TranscriptDTO getTranscript(Long id) {
        Student student = getStudentById(id);
        TranscriptDTO dto = new TranscriptDTO();
        dto.setStudentId(student.getId());
        dto.setStudentName(student.getName());
        dto.setCumulativeGpa(student.getGpa());
        dto.setTotalCredits(student.getCreditsCompleted());

        Map<String, TranscriptDTO.SemesterTranscriptDTO> semesterMap = new TreeMap<>(Collections.reverseOrder());

        for (Enrollment e : student.getEnrollments()) {
            if (!"APPROVED".equalsIgnoreCase(e.getEnrollmentStatus()))
                continue;

            String semKey = e.getYear() + "-" + e.getSemester();
            TranscriptDTO.SemesterTranscriptDTO semDto = semesterMap.computeIfAbsent(semKey, k -> {
                TranscriptDTO.SemesterTranscriptDTO s = new TranscriptDTO.SemesterTranscriptDTO();
                s.setSemester(e.getSemester());
                s.setYear(e.getYear());
                s.setCourses(new ArrayList<>());
                s.setSemesterCredits(0);
                s.setSemesterGpa(0.0);
                return s;
            });

            TranscriptDTO.CourseGradeDTO cDto = new TranscriptDTO.CourseGradeDTO();
            cDto.setCourseCode(e.getCourse().getCourseCode());
            cDto.setTitle(e.getCourse().getTitle());
            cDto.setCredits(e.getCourse().getCredits());
            cDto.setGrade(e.getGrade());

            semDto.getCourses().add(cDto);
            semDto.setSemesterCredits(semDto.getSemesterCredits() + e.getCourse().getCredits().intValue());
        }

        // Calculate semester GPAs
        for (TranscriptDTO.SemesterTranscriptDTO sem : semesterMap.values()) {
            double points = 0;
            double credits = 0;
            for (TranscriptDTO.CourseGradeDTO c : sem.getCourses()) {
                double gp = convertGradeToPoints(c.getGrade());
                if (!"N/A".equals(c.getGrade())) {
                    points += (gp * c.getCredits());
                    credits += c.getCredits();
                }
            }
            if (credits > 0) {
                sem.setSemesterGpa(Math.round((points / credits) * 100.0) / 100.0);
            }
        }

        dto.setSemesters(new ArrayList<>(semesterMap.values()));
        return dto;
    }

    private double convertGradeToPoints(String grade) {
        return switch (grade) {
            case "A" -> 4.0;
            case "A-" -> 3.7;
            case "B+" -> 3.3;
            case "B" -> 3.0;
            case "B-" -> 2.7;
            case "C+" -> 2.3;
            case "C" -> 2.0;
            case "C-" -> 1.7;
            case "D+" -> 1.3;
            case "D" -> 1.0;
            default -> 0.0;
        };
    }
}
