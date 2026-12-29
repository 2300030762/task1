package client;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@FeignClient(name = "student-service")
public interface StudentClient {
    @GetMapping("/students/{id}")
    Map<String, Object> getStudentById(@PathVariable("id") Long id);
}
