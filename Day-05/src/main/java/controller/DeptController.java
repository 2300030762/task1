package controller;

import model.Department;
import repository.DepartmentRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/departments")
public class DeptController {

    private final DepartmentRepository repo;

    public DeptController(DepartmentRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public Department save(@RequestBody Department dept) {
        return repo.save(dept);
    }

    @GetMapping
    public List<Department> getAll() {
        return repo.findAll();
    }
}