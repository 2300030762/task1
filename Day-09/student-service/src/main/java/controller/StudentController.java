package controller;
import model.Student;
import service.StudentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }
    @PostMapping public Student add(@RequestBody Student s) { return service.addStudent(s); }
    @GetMapping public List<Student> getAll() { return service.getAllStudents(); }
    @GetMapping("/{id}") public Student getById(@PathVariable Long id) { return service.getStudentById(id); }
}

