package controller;

import exception.StudentNotFoundException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import model.Student;
import repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Student Management", description = "APIs for managing students")
public class StudentController {

    private final StudentRepository repository;

    public StudentController(StudentRepository repository) {
        this.repository = repository;
    }

    @Operation(summary = "Get all students", description = "Returns list of all students")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    @GetMapping("/students")
    public List<Student> getAll() {
        return repository.findAll();
    }

    @Operation(summary = "Get student by ID", description = "Returns one student by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student found",
            content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    })
    @GetMapping("/students/{id}")
    public Student getById(
            @Parameter(description = "Student ID", example = "1") @PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    @Operation(summary = "Add new student", description = "Creates a new student")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student created",
            content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "400", description = "Invalid student data", content = @Content)
    })
    @PostMapping("/students")
    public Student add(@Valid @RequestBody Student student) {
        return repository.save(student);
    }

    @Operation(summary = "Update student", description = "Updates existing student by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student updated",
            content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "404", description = "Student not found", content = @Content),
        @ApiResponse(responseCode = "400", description = "Invalid student data", content = @Content)
    })
    @PutMapping("/students/{id}")
    public Student update(
            @Parameter(description = "Student ID", example = "1") @PathVariable Long id,
            @Valid @RequestBody Student s) {
        if (!repository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        s.setStudentId(id);
        return repository.save(s);
    }

    @Operation(summary = "Delete student", description = "Deletes student by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student deleted"),
        @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    })
    @DeleteMapping("/students/{id}")
    public void delete(
            @Parameter(description = "Student ID", example = "1") @PathVariable Long id) {
        if (!repository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        repository.deleteById(id);
    }

    @Operation(summary = "Get students by department")
    @GetMapping("/students/department/{department}")
    public List<Student> getByDepartment(
            @Parameter(description = "Department name", example = "CSE") @PathVariable String department) {
        return repository.findByDepartment(department);
    }

    @Operation(summary = "Search students by name")
    @GetMapping("/students/search")
    public List<Student> getByName(
            @Parameter(description = "Student name", example = "Ananya") @RequestParam String name) {
        return repository.findByStudentName(name);
    }

    @Operation(summary = "Get students with marks greater than given value")
    @GetMapping("/students/marks/greater-than/{marks}")
    public List<Student> getByMarks(
            @Parameter(description = "Minimum marks", example = "80") @PathVariable int marks) {
        return repository.findByMarksGreaterThan(marks);
    }

    @Operation(summary = "Get students with pagination")
    @GetMapping("/students/page")
    public Page<Student> getStudentsByPage(
            @Parameter(description = "Page number", example = "0") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size", example = "5") @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return repository.findAll(pageable);
    }

    @Operation(summary = "Sort students by name ascending")
    @GetMapping("/students/sort/name")
    public List<Student> sortByName() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "studentName"));
    }

    @Operation(summary = "Sort students by marks descending")
    @GetMapping("/students/sort/marks")
    public List<Student> sortByMarks() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "marks"));
    }

    @Operation(summary = "Get students by department with pagination")
    @GetMapping("/students/department/{department}/page")
    public Page<Student> getByDepartmentPage(
            @Parameter(description = "Department name", example = "CSE") @PathVariable String department,
            @Parameter(description = "Page number", example = "0") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size", example = "5") @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return repository.findByDepartment(department, pageable);
    }
}