# Day 07 - Introduction to Microservices

## Exercise 1: Monolithic Student Management Application
Single Spring Boot application containing Student, Course, Marks and Department modules, deployed as one unit with one database.

## Exercise 2: Dependencies Between Modules
- Department to Student: One department has many students.
- Student to Course: One student enrolls in many courses.
- Marks to Student: Marks belong to a student (studentId).
- Marks to Course: Marks are scored in a course (courseId).
All modules share the same codebase and database, so a change in one module requires redeploying the whole application.

## Exercise 3: Monolithic Architecture
Client (Swagger UI / Browser)
        |
Single Spring Boot Application
[ Student | Course | Marks | Department ]
        |
Single Database

## Exercise 4: Monolithic vs Microservices
| Feature | Monolithic | Microservices |
| --- | --- | --- |
| Structure | Single application | Many small independent services |
| Database | One shared database | Separate database per service |
| Deployment | Deploy whole app together | Deploy each service independently |
| Scaling | Scale whole app | Scale only required service |
| Failure | One failure can affect all | Failure isolated to one service |
| Complexity | Simple to develop initially | Complex communication and management |
