# GenAI Exercise Notes

## 1. Sample REST API Test Cases (POST /students)
- Valid payload returns `201 Created` and persisted ID.
- Missing `studentName` returns `400 Bad Request` with `fieldErrors.studentName`.
- Invalid email format returns `400 Bad Request`.
- Marks below `0` or above `100` return `400 Bad Request`.
- Duplicate email returns `409 Conflict`.
- `GET /students/999` returns `404 Not Found`.

## 2. Debugging Example: `DataIntegrityViolationException`
- Cause: inserting a duplicate value into a column marked `unique = true` (e.g., `email`), or violating a foreign key constraint.
- Steps:
  1. Read the root cause line in the stack trace (`Duplicate entry '...' for key ...`).
  2. Check entity constraints and incoming request payload.
  3. Add an explicit repository check (e.g., `existsByEmail`) and throw a domain exception handled by `@RestControllerAdvice` with HTTP `409`.

## 3. SQL Queries Verified
```sql
SELECT department, COUNT(*) AS total, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY department
ORDER BY avg_marks DESC;

SELECT student_name, marks
FROM students
WHERE marks > (SELECT AVG(marks) FROM students);
```

## 4. Service Class Code Review Checklist
- Use constructor injection rather than field `@Autowired`.
- Mark multi-step write methods with `@Transactional`.
- Do not return entities with sensitive fields directly (use DTOs/records).
- Validate inputs at the controller boundary with `@Valid`.
- Avoid throwing generic `RuntimeException` when a specific status code is needed.
