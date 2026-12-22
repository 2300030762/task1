package controller;

import model.Student;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/students")
public class StudentController {

    private List<Student> students = new ArrayList<>(Arrays.asList(
        new Student(1L, "Aarav", "CSE", "aarav@gmail.com", 85),
        new Student(2L, "Priya", "ECE", "priya@gmail.com", 92)
    ));

    @GetMapping
    public List<Student> getAll() {
        return students;
    }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) {
        return students.stream()
            .filter(s -> s.getStudentId().equals(id))
            .findFirst().orElse(null);
    }

    @PostMapping
    public Student add(@RequestBody Student s) {
        students.add(s);
        return s;
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student updated) {
        for (Student s : students) {
            if (s.getStudentId().equals(id)) {
                s.setStudentName(updated.getStudentName());
                s.setDepartment(updated.getDepartment());
                s.setEmail(updated.getEmail());
                s.setMarks(updated.getMarks());
                return s;
            }
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        students.removeIf(s -> s.getStudentId().equals(id));
        return "Deleted student with id: " + id;
    }
}