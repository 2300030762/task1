package controller;
import model.Marks;
import repository.MarksRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/marks")
public class MarksController {
    private final MarksRepository repo;
    public MarksController(MarksRepository repo) { this.repo = repo; }
    @PostMapping public Marks add(@RequestBody Marks m) { return repo.save(m); }
    @GetMapping public List<Marks> getAll() { return repo.findAll(); }
}
