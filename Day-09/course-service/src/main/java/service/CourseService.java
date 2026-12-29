package service;
import model.Course;
import repository.CourseRepository;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class CourseService {
    private final CourseRepository repo;
    public CourseService(CourseRepository repo) { this.repo = repo; }
    public Course addCourse(Course c) { return repo.save(c); }
    public List<Course> getAllCourses() { return repo.findAll(); }
    public Course getCourseById(Long id) { return repo.findById(id).orElse(null); }
}

