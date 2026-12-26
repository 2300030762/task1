package com.onlinegrocery.backend.controller;

import com.onlinegrocery.backend.model.Feedback;
import com.onlinegrocery.backend.service.FeedbackService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {
    private final FeedbackService service;
    public FeedbackController(FeedbackService service) { this.service = service; }

    @GetMapping
    public List<Feedback> getAll() { return service.getAll(); }

    @GetMapping("/crop/{cropId}")
    public List<Feedback> getByCrop(@PathVariable Long cropId) { return service.getByCrop(cropId); }

    @PostMapping
    public Feedback save(@RequestBody Feedback f) { return service.save(f); }
}