package com.onlinegrocery.backend.service;

import com.onlinegrocery.backend.model.Feedback;
import com.onlinegrocery.backend.repository.FeedbackRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FeedbackService {
    private final FeedbackRepository repo;
    public FeedbackService(FeedbackRepository repo) { this.repo = repo; }
    public List<Feedback> getAll() { return repo.findAll(); }
    public List<Feedback> getByCrop(Long cropId) { return repo.findByCropId(cropId); }
    public Feedback save(Feedback f) { f.setId(null); return repo.save(f); }
}