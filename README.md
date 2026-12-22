# Student Management System

A Spring Boot + MySQL + React project for managing students.
Built as part of Day-1 learning tasks.

## Tech Stack
- Backend: Spring Boot 4.2.1, Java 21, Spring Data JPA, MySQL
- Frontend: React (Vite)
- Build Tool: Maven

## Day-1 Task-2 - JPA Custom Methods
Implemented custom finder methods in StudentRepository:

- findByDepartment(String department)
- findByStudentName(String studentName)
- findByMarksGreaterThan(int marks)

## API Endpoints
- POST /students - Add new student
- GET /students - Get all students
- GET /students/{id} - Get student by ID
- GET /students/department/{department} - Get students by department
- GET /students/search?name={name} - Search student by name
- GET /students/marks/greater-than/{marks} - Students with marks greater than value
- PUT /students/{id} - Update student
- DELETE /students/{id} - Delete student

## How to Run Backend
cd demo
./mvnw spring-boot:run
Backend runs on: http://localhost:8082

## How to Run Frontend
cd student-react-app
npm install
npm run dev

## Database
- Database: studentdb
- Created automatically via createDatabaseIfNotExist=true
- Configured in demo/src/main/resources/application.properties

## Author
Yerradla Srilaxmi - 2300030762
