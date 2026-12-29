package client;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/courses/{id}")
    Map<String, Object> getCourseById(@PathVariable("id") Long id);
}
