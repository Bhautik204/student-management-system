# Student Course Management System

A Spring Boot application for managing students, courses, and enrollments. This project features both a RESTful API and a modern, responsive web interface built with Thymeleaf.

## Overview

This project manages the many-to-many relationship between Students and Courses through Enrollments. It is designed with a clean architecture and a premium user interface.

## Technologies

*   **Backend**: Java 21, Spring Boot 3.5.5
*   **Frontend**: Thymeleaf, HTML5, CSS3 (Custom Design System)
*   **Build Tool**: Maven
*   **Database**: PostgreSQL 16 (with pgAdmin for management)
*   **Containerization**: Docker Compose

## Features

*   **Student Management**: Add, view, and list students.
*   **Course Management**: Create and list courses.
*   **Enrollment Management**: Enroll students in courses and view active enrollments.
*   **Modern UI**: Responsive design with a custom color palette, clean typography (Inter font), and interactive components.
*   **Database Management**: pgAdmin web interface for easy database administration.

## Application Structure

The project follows a standard layered architecture:
*   **Controller**:
    *   `Top-Level Controllers`: Handle REST API requests.
    *   `View Controllers`: Serve Thymeleaf HTML templates for the UI.
*   **Service**: Contains business logic.
*   **Repository**: Handles database interactions using Spring Data JPA.
*   **Model**: JPA Entities (`Student`, `Course`, `Enrollment`).

## Getting Started

### Prerequisites

*   Java 21 or higher
*   Maven (wrapper included)
*   Docker and Docker Compose (for PostgreSQL database)

### Quick Setup

#### Option 1: Full Stack (Recommended)
Run the entire application + database + pgAdmin in Docker:

```bash
# Start everything
./postgres-commands.sh start-all
```
The app will be at `http://localhost:8080` (may take a minute to start).

#### Option 2: Database Only
Run only the database in Docker, and the app locally:

1.  **Start Database**:
    ```bash
    ./postgres-commands.sh start
    ```

2.  **Run App Locally**:
    ```bash
    ./mvnw clean spring-boot:run
    ```

### Accessing the Web Interface

Open your browser and navigate to:

*   **Dashboard**: `http://localhost:8080/`
*   **Manage Students**: `http://localhost:8080/students-view`
*   **Manage Courses**: `http://localhost:8080/courses-view`
*   **Manage Enrollments**: `http://localhost:8080/enrollments-view`

## Database Access

The application uses PostgreSQL as the production database.

### Environment Configuration
The application supports environment variables for security. You can set these in a `.env` file or your deployment environment:

*   `SPRING_DATASOURCE_URL`: JDBC URL (default: localhost)
*   `SPRING_DATASOURCE_USERNAME`: Database user
*   `SPRING_DATASOURCE_PASSWORD`: Database password

### pgAdmin Web Interface (Recommended)
*   **URL**: `http://localhost:5050`
*   **Email**: `admin@student.com`
*   **Password**: `admin`

**Quick Commands:**
```bash
# Open pgAdmin in browser
./postgres-commands.sh pgadmin

# Open PostgreSQL shell
./postgres-commands.sh shell

# View all available commands
./postgres-commands.sh help
```

### Direct PostgreSQL Connection
*   **Host**: `localhost`
*   **Port**: `5432`
*   **Database**: `student_management`
*   **Username**: `postgres`
*   **Password**: `postgres`

### 📚 Detailed Documentation
- **[pgAdmin Usage Guide](PGADMIN-GUIDE.md)** - How to use pgAdmin

## REST API Endpoints

The application also exposes REST endpoints:
*   `GET /students`, `POST /students`, etc.
*   `GET /courses`, `POST /courses`, etc.
