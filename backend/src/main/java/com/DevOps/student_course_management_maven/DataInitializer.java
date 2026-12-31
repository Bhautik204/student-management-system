package com.DevOps.student_course_management_maven;

import com.DevOps.student_course_management_maven.model.*;
import com.DevOps.student_course_management_maven.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final StudentRepository studentRepo;
    private final CourseRepository courseRepo;
    private final EnrollmentRepository enrollmentRepo;
    private final FacultyRepository facultyRepo;
    private final AdminRepository adminRepo;
    private final AssignmentRepository assignmentRepo;
    private final DepartmentRepository departmentRepo;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(StudentRepository studentRepo, CourseRepository courseRepo,
            EnrollmentRepository enrollmentRepo, FacultyRepository facultyRepo,
            AdminRepository adminRepo, AssignmentRepository assignmentRepo,
            DepartmentRepository departmentRepo, PasswordEncoder passwordEncoder) {
        this.studentRepo = studentRepo;
        this.courseRepo = courseRepo;
        this.enrollmentRepo = enrollmentRepo;
        this.facultyRepo = facultyRepo;
        this.adminRepo = adminRepo;
        this.assignmentRepo = assignmentRepo;
        this.departmentRepo = departmentRepo;
        this.passwordEncoder = passwordEncoder;
    }

    private Department findOrSeedDept(String name, String loc, double budget) {
        return departmentRepo.findByDeptName(name)
                .orElseGet(() -> {
                    Department d = new Department();
                    d.setDeptName(name);
                    d.setLocation(loc);
                    d.setBudget(budget);
                    return departmentRepo.save(d);
                });
    }

    @Override
    public void run(String... args) throws Exception {
        Department csDept = findOrSeedDept("Computer Science", "Engineering Block B", 500000.0);
        Department bioDept = findOrSeedDept("Biology", "Life Sciences Center", 350000.0);
        Department mathDept = findOrSeedDept("Mathematics", "Calculus Tower", 200000.0);

        if (courseRepo.count() == 0 && studentRepo.count() == 0) {
            // ── Students ──────────────────────────────────────────────────────────
            Student s1 = new Student();
            s1.setName("Alice Johnson");
            s1.setEmail("alice.j@example.com");
            s1.setUsername("alice123");
            s1.setPassword(passwordEncoder.encode("password"));
            s1.setDepartment(csDept);
            studentRepo.save(s1);

            Student s2 = new Student();
            s2.setName("Bob Smith");
            s2.setEmail("bob.smith@example.com");
            s2.setUsername("bob123");
            s2.setPassword(passwordEncoder.encode("password"));
            s2.setDepartment(bioDept);
            studentRepo.save(s2);

            Student s3 = new Student();
            s3.setName("Charlie Brown");
            s3.setEmail("charlie.b@example.com");
            s3.setUsername("charlie123");
            s3.setPassword(passwordEncoder.encode("password"));
            s3.setDepartment(mathDept);
            studentRepo.save(s3);

            // ── Faculty ───────────────────────────────────────────────────────────
            Faculty f1 = new Faculty();
            f1.setName("Dr. Sarah Jenkins");
            f1.setUsername("sarahj");
            f1.setPassword(passwordEncoder.encode("faculty123"));
            f1.setEmail("sarah.j@example.com");
            f1.setDepartment(csDept);
            f1.setDesignation("Professor");
            f1.setSalary(95000.0);
            facultyRepo.save(f1);

            // ── Admin ─────────────────────────────────────────────────────────────
            Admin a1 = new Admin();
            a1.setName("System Administrator");
            a1.setUsername("admin123");
            a1.setPassword(passwordEncoder.encode("adminpass"));
            a1.setEmail("admin@example.com");
            adminRepo.save(a1);

            // ── Courses ───────────────────────────────────────────────────────────
            Course c1 = new Course();
            c1.setCourseCode("CS-101");
            c1.setTitle("Intro to Computer Science");
            c1.setSubtitle("Core Curriculum");
            c1.setDepartment(csDept);
            c1.setInstructorName("Dr. Emily Chen");
            c1.setInstructorInitials("EC");
            c1.setCredits(4.0);
            c1.setStatus("ACTIVE");
            c1.setCapacity(150);
            c1.setSchedule("Mon, Wed, Fri • 10:00–11:30 AM");
            c1.setLocation("Building 4, Room 102");
            c1.setDescription("Fundamental concepts of computation, algorithms, and programming paradigms.");
            c1.setBannerGradient("from-blue-500 to-primary");
            c1.setStartTime("10:00");
            c1.setEndTime("11:30");
            c1.setDaysOfWeek("MWF");
            c1.setSyllabusJson(
                    "{\"objectives\":[\"Understand algorithms\",\"Master Java basics\"],\"grading\":{\"Midterm\":\"30%\",\"Final\":\"40%\",\"Labs\":\"30%\"}}");
            courseRepo.save(c1);

            Course c2 = new Course();
            c2.setCourseCode("BIO-201");
            c2.setTitle("Molecular Biology");
            c2.setSubtitle("Advanced Science Track");
            c2.setDepartment(bioDept);
            c2.setInstructorName("Prof. James Wilson");
            c2.setInstructorInitials("JW");
            c2.setCredits(3.0);
            c2.setStatus("ACTIVE");
            c2.setCapacity(100);
            c2.setSchedule("Tue, Thu • 2:00–3:30 PM");
            c2.setLocation("Science Block, Lab 5");
            c2.setDescription("Study of biological systems at the molecular level.");
            c2.setBannerGradient("from-emerald-500 to-teal-600");
            c2.setStartTime("14:00");
            c2.setEndTime("15:30");
            c2.setDaysOfWeek("TR");
            c2.setSyllabusJson(
                    "{\"objectives\":[\"Cell structure\",\"DNA replication\"],\"grading\":{\"Project\":\"50%\",\"Exam\":\"50%\"}}");
            courseRepo.save(c2);

            Course c3 = new Course();
            c3.setCourseCode("MATH-301");
            c3.setTitle("Calculus III");
            c3.setSubtitle("Advanced Mathematics");
            c3.setDepartment(mathDept);
            c3.setInstructorName("Dr. Sarah Kim");
            c3.setInstructorInitials("SK");
            c3.setCredits(4.0);
            c3.setStatus("ACTIVE");
            c3.setCapacity(60);
            c3.setSchedule("Mon, Wed • 8:00–9:30 AM");
            c3.setLocation("Math Tower, Room 301");
            c3.setDescription("Multivariable calculus.");
            c3.setBannerGradient("from-violet-500 to-purple-700");
            c3.setStartTime("08:00");
            c3.setEndTime("09:30");
            c3.setDaysOfWeek("MW");
            c3.setSyllabusJson(
                    "{\"objectives\":[\"Partial derivatives\",\"Multiple integrals\"],\"grading\":{\"Homework\":\"20%\",\"Quizzes\":\"30%\",\"Final\":\"50%\"}}");
            courseRepo.save(c3);

            // ── Enrollments & Assignments ────────────────────
            seedEnrollment(s1, c1, "A", 30, "FALL", 2024, 98.5);
            seedEnrollment(s1, c2, "B+", 45, "FALL", 2024, 92.0);
            seedEnrollment(s1, c3, "N/A", 5, "SPRING", 2025, 100.0);

            seedAssignment(s1, c1, "Midterm Exam", "COMPLETED", "A",
                    "Comprehensive examination covering chapters 1-5, including algorithms and basic code analysis.");
            seedAssignment(s1, c1, "Final Project", "SUBMITTED", "N/A",
                    "Development of a full-stack student management portal using Spring Boot and React.");
            seedAssignment(s1, c1, "Weekly Lab 1", "COMPLETED", "A-",
                    "Initialization of local development environment and git repository configuration.");

            System.out.println("[DataInitializer] Seeded data with assignments and analytics fields.");
        }

        if (assignmentRepo.count() == 0 && studentRepo.count() > 0) {
            Student s1 = studentRepo.findAll().get(0);
            s1.setGpa(3.85);
            s1.setCreditsCompleted(45);
            s1.setRetentionRate(98.5);
            studentRepo.save(s1);

            Course c1 = courseRepo.findAll().get(0);
            seedAssignment(s1, c1, "Midterm Exam", "COMPLETED", "A",
                    "Comprehensive examination covering chapters 1-5, including algorithms and basic code analysis.");
            seedAssignment(s1, c1, "Final Project", "SUBMITTED", "N/A",
                    "Development of a full-stack student management portal using Spring Boot and React.");
            seedAssignment(s1, c1, "Weekly Lab 1", "COMPLETED", "A-",
                    "Initialization of local development environment and git repository configuration.");
            System.out.println("[DataInitializer] Seeded assignments for existing student.");
        }
    }

    private void seedEnrollment(Student s, Course c, String grade, int daysAgo, String semester, int year,
            double attendance) {
        Enrollment e = new Enrollment();
        e.setStudent(s);
        e.setCourse(c);
        e.setGrade(grade);
        e.setSemester(semester);
        e.setYear(year);
        e.setAttendanceRate(attendance);
        e.setEnrollmentDate(LocalDateTime.now().minusDays(daysAgo));
        enrollmentRepo.save(e);
    }

    private void seedAssignment(Student s, Course c, String title, String status, String grade, String description) {
        Assignment a = new Assignment();
        a.setStudent(s);
        a.setCourse(c);
        a.setTitle(title);
        a.setStatus(status);
        a.setGrade(grade);
        a.setDescription(description);
        a.setDueDate(LocalDateTime.now().plusDays(7));
        assignmentRepo.save(a);
    }
}
