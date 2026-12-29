package controller;
import model.Course;
import service.CourseService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/courses")
public class CourseController {
    private final CourseService service;
    public CourseController(CourseService service) { this.service = service; }
    @PostMapping public Course add(@RequestBody Course c) { return service.addCourse(c); }
    @GetMapping public List<Course> getAll() { return service.getAllCourses(); }
    @GetMapping("/{id}") public Course getById(@PathVariable Long id) { return service.getCourseById(id); }
}

