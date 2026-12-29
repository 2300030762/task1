package service;
import model.Marks;
import repository.MarksRepository;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class MarksService {
    private final MarksRepository repo;
    public MarksService(MarksRepository repo) { this.repo = repo; }
    public Marks addMarks(Marks m) { return repo.save(m); }
    public List<Marks> getAllMarks() { return repo.findAll(); }
}
