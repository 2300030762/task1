package controller;

import exception.StudentNotFoundException;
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
public class StudentController {

    private final StudentRepository repository;

    public StudentController(StudentRepository repository) {
        this.repository = repository;
    }

    // Day-01 - Anni students
    @GetMapping("/students")
    public List<Student> getAll() {
        return repository.findAll();
    }

    // Day-01 - Oka student by Id
    @GetMapping("/students/{id}")
    public Student getById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    // Day-01 - Kotha student add
    @PostMapping("/students")
    public Student add(@Valid @RequestBody Student student) {
        return repository.save(student);
    }

    // Day-01 - Update
    @PutMapping("/students/{id}")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student s) {
        if (!repository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        s.setStudentId(id);
        return repository.save(s);
    }

    // Day-01 - Delete
    @DeleteMapping("/students/{id}")
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        repository.deleteById(id);
    }

    // ---- Day-02 Exercise 2 ----

    @GetMapping("/students/department/{department}")
    public List<Student> getByDepartment(@PathVariable String department) {
        return repository.findByDepartment(department);
    }

    @GetMapping("/students/search")
    public List<Student> getByName(@RequestParam String name) {
        return repository.findByStudentName(name);
    }

    @GetMapping("/students/marks/greater-than/{marks}")
    public List<Student> getByMarks(@PathVariable int marks) {
        return repository.findByMarksGreaterThan(marks);
    }

    // ---- Day-03 Exercise 1 - Pagination and Sorting ----

    @GetMapping("/students/page")
    public Page<Student> getStudentsByPage(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return repository.findAll(pageable);
    }

    @GetMapping("/students/sort/name")
    public List<Student> sortByName() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "studentName"));
    }

    @GetMapping("/students/sort/marks")
    public List<Student> sortByMarks() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "marks"));
    }

    @GetMapping("/students/department/{department}/page")
    public Page<Student> getByDepartmentPage(
            @PathVariable String department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return repository.findByDepartment(department, pageable);
    }
}