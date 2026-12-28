# Day 04 - Exception Handling and REST API Validation

## Validation
- Added `spring-boot-starter-validation` dependency
- `@NotBlank` - studentName, department, email empty undakudadhu
- `@Email` - correct email format undali
- `@Min(0)` / `@Max(100)` - marks range
- `@Valid` - POST and PUT methods lo validation trigger cheyadaniki

## Exception Handling
- `StudentNotFoundException` - custom exception
- `GlobalExceptionHandler` with `@RestControllerAdvice`
- Student lekapothe: `404` - Student not found with id
- Validation fail aithe: `400` - field-wise error messages

## Tested
- GET /students/999 -> 404
- POST /students with wrong data -> 400
- POST /students with correct data -> saved