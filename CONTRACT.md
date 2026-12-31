# EduCore API Data Contract (CONTRACT.md)

This document lists all available endpoints for the University Portal Student Management System.

## 👥 Authentication

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/v1/auth/login` | Authenticate user (Admin/Faculty/Student) |

## 🏛️ Admin Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/v1/admin/stats` | Retrieve global university analytics (KPIs, growth, recent activities) |
| GET | `/api/v1/admin/approvals` | List pending approvals (courses, tenure, etc.) |
| POST | `/api/v1/admin/enroll` | Process a new enrollment |

## 🎓 Student Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/v1/students/{id}/analytics` | Retrieve student performance trends and GPA distribution |
| GET | `/api/v1/students/{id}/schedule` | Retrieve weekly class schedule |
| GET | `/api/v1/students/{id}/transcript` | Retrieve academic record |
| GET | `/api/v1/students/{id}/assignments` | List all assignments and status |
| GET | `/api/v1/assignments/student/{id}` | Direct access to student assignments |

## 👨‍🏫 Faculty Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/v1/faculty/courses/{code}/roster` | List students and current grades for a specific course |
| POST | `/api/v1/faculty/grades/batch-save` | Save grades for multiple students at once |
| POST | `/api/v1/assignments` | Create a new assignment |

## 📚 Course Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/v1/courses` | List all available courses (Catalog) |
| GET | `/api/v1/courses/{id}` | Retrieve full details and syllabus for a specific course |
