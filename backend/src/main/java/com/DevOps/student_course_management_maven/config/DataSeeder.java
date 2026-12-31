package com.DevOps.student_course_management_maven.config;

import com.DevOps.student_course_management_maven.model.*;
import com.DevOps.student_course_management_maven.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.*;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner initData(
            AdminRepository adminRepository,
            StudentRepository studentRepository,
            FacultyRepository facultyRepository,
            CourseRepository courseRepository,
            EnrollmentRepository enrollmentRepository,
            DepartmentRepository departmentRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            // Seed Departments first
            Department csDept = departmentRepository.findByDeptName("Computer Science")
                    .orElseGet(() -> {
                        Department d = new Department();
                        d.setDeptName("Computer Science");
                        d.setLocation("Engineering Block B");
                        d.setBudget(500000.0);
                        return departmentRepository.save(d);
                    });

            Department engDept = departmentRepository.findByDeptName("Engineering")
                    .orElseGet(() -> {
                        Department d = new Department();
                        d.setDeptName("Engineering");
                        d.setLocation("Block A");
                        d.setBudget(450000.0);
                        return departmentRepository.save(d);
                    });

            Department mathDept = departmentRepository.findByDeptName("Mathematics")
                    .orElseGet(() -> {
                        Department d = new Department();
                        d.setDeptName("Mathematics");
                        d.setLocation("Calculus Tower");
                        d.setBudget(200000.0);
                        return departmentRepository.save(d);
                    });

            Department list[] = { csDept, engDept, mathDept };

            // 1. Seed Admins to reach 2
            long adminCount = adminRepository.count();
            if (adminCount < 2) {
                for (long i = adminCount + 1; i <= 2; i++) {
                    Admin admin = new Admin();
                    admin.setName("Admin User " + i);
                    admin.setUsername("admin" + i);
                    admin.setEmail("admin" + i + "@university.com");
                    admin.setPassword(passwordEncoder.encode("admin123"));
                    adminRepository.save(admin);
                }
                System.out.println(">> Seeded " + (2 - adminCount) + " more Admins.");
            }

            // 2. Seed Faculty to reach 50
            long facultyCount = facultyRepository.count();
            if (facultyCount < 50) {
                for (long i = facultyCount + 1; i <= 50; i++) {
                    Faculty faculty = new Faculty();
                    faculty.setName("Dr. Instructor " + i);
                    faculty.setUsername("faculty" + i);
                    faculty.setEmail("faculty" + i + "@university.com");
                    faculty.setPassword(passwordEncoder.encode("faculty123"));
                    faculty.setDepartment(list[(int) (i % list.length)]);
                    faculty.setDesignation("Assistant Professor");
                    faculty.setSalary(75000.0);
                    faculty.setStatus("ACTIVE");
                    faculty.setJoinDate("2023-01-" + String.format("%02d", (int) ((i % 28) + 1)));
                    facultyRepository.save(faculty);
                }
                System.out.println(">> Seeded " + (50 - facultyCount) + " more Faculty.");
            }

            // 3. Seed Students to reach 100
            long studentCount = studentRepository.count();
            if (studentCount < 100) {
                String[] majors = { "Computer Science", "Software Engineering", "Data Science", "Cybersecurity", "IT" };
                for (long i = studentCount + 1; i <= 100; i++) {
                    Student student = new Student();
                    student.setName("Student Name " + i);
                    student.setUsername("student" + i);
                    student.setEmail("student" + i + "@university.com");
                    student.setPassword(passwordEncoder.encode("student123"));
                    student.setMajor(majors[(int) (i % majors.length)]);
                    student.setDepartment(list[(int) (i % list.length)]);
                    student.setDob("2000-01-01");
                    student.setAddress("Campus Street " + i);
                    student.setContactNo("9876543210");
                    student.setGpa(2.0 + (new Random().nextDouble() * 2.0));
                    student.setCreditsCompleted(12 + (new Random().nextInt(100)));
                    student.setAvatarUrl("https://ui-avatars.com/api/?name=Student+" + i + "&background=random");
                    studentRepository.save(student);
                }
                System.out.println(">> Seeded " + (100 - studentCount) + " more Students.");
            }

            // 4. Seed Courses (10)
            if (courseRepository.count() == 0) {
                String[] courses = {
                        "Intro to Programming", "Data Structures", "Web Development",
                        "Database Systems", "Software Engineering", "AI & ML",
                        "Cloud Computing", "Cyber Security", "Mobile App Dev", "Discrete Math"
                };
                for (int i = 0; i < courses.length; i++) {
                    Course course = new Course();
                    course.setCourseCode("CS-" + (100 + i));
                    course.setTitle(courses[i]);
                    course.setSubtitle("Mastering the fundamentals of " + courses[i]);
                    course.setDepartment(csDept);
                    course.setInstructorName("Dr. Instructor " + ((i % 50) + 1));
                    course.setCredits(3.0);
                    course.setCapacity(150);
                    course.setStatus("Active");
                    course.setDescription("Comprehensive study in " + courses[i]);
                    course.setBannerGradient("from-blue-600 to-indigo-700");
                    courseRepository.save(course);
                }
                System.out.println(">> Seeded 10 Courses.");
            }

            // 5. Seed some Enrollments for analytics
            if (enrollmentRepository.count() == 0) {
                List<Student> students = studentRepository.findAll();
                List<Course> coursesList = courseRepository.findAll();
                String[] statuses = { "APPROVED", "PENDING", "REJECTED" };
                String[] grades = { "A", "A-", "B+", "B", "C+", "C", "PENDING" };

                for (int i = 0; i < 200; i++) {
                    Enrollment en = new Enrollment();
                    en.setStudent(students.get(new Random().nextInt(students.size())));
                    en.setCourse(coursesList.get(new Random().nextInt(coursesList.size())));
                    en.setEnrollmentStatus(statuses[new Random().nextInt(statuses.length)]);
                    en.setEnrollmentDate(LocalDateTime.now().minusMonths(new Random().nextInt(3)));

                    if ("APPROVED".equals(en.getEnrollmentStatus())) {
                        en.setGrade(grades[new Random().nextInt(grades.length)]);
                    } else {
                        en.setGrade("N/A");
                    }

                    try {
                        enrollmentRepository.save(en);
                    } catch (Exception e) {
                        // Ignore unique constraint violations (duplicate enrollment)
                    }
                }
                System.out.println(">> Seeded ~200 Enrollments.");
            }
        };
    }
}
