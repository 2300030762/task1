package com.onlinegrocery.backend.repository;

import com.onlinegrocery.backend.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByCropId(Long cropId);
}