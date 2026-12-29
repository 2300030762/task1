package controller;
import model.Marks;
import service.MarksService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/marks")
public class MarksController {
    private final MarksService service;
    public MarksController(MarksService service) { this.service = service; }
    @PostMapping public Marks add(@RequestBody Marks m) { return service.addMarks(m); }
    @GetMapping public List<Marks> getAll() { return service.getAllMarks(); }
}
