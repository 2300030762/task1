package controller;
import model.Marks;
import service.MarksService;
import client.StudentClient;
import client.CourseClient;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
@RequestMapping("/marks")
public class MarksController {
    private final MarksService service;
    private final StudentClient studentClient;
    private final CourseClient courseClient;
    public MarksController(MarksService service, StudentClient studentClient, CourseClient courseClient) {
        this.service = service;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }
    @PostMapping public Marks add(@RequestBody Marks m) { return service.addMarks(m); }
    @GetMapping public List<Marks> getAll() { return service.getAllMarks(); }
    @GetMapping("/details/{studentId}/{courseId}")
    public Map<String, Object> getDetails(@PathVariable Long studentId, @PathVariable Long courseId) {
        Map<String, Object> result = new HashMap<>();
        result.put("student", studentClient.getStudentById(studentId));
        result.put("course", courseClient.getCourseById(courseId));
        result.put("marks", service.getAllMarks());
        return result;
    }
}
