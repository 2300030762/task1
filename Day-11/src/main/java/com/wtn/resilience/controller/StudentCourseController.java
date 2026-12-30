package com.wtn.resilience.controller;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@RestController
public class StudentCourseController {

    private final RestTemplate restTemplate;

    public StudentCourseController(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @GetMapping("/students/{id}/courses")
    @CircuitBreaker(name = "courseService", fallbackMethod = "courseFallback")
    public Map<String, Object> getStudentCourses(@PathVariable Long id) {
        Object courses = restTemplate.getForObject("http://localhost:8082/courses", Object.class);
        return Map.of("studentId", id, "source", "course-service", "courses", courses == null ? List.of() : courses);
    }

    public Map<String, Object> courseFallback(Long id, Throwable ex) {
        return Map.of(
                "studentId", id,
                "source", "fallback",
                "message", "Course Service is temporarily unavailable. Showing empty course list.",
                "reason", ex.getClass().getSimpleName(),
                "courses", List.of()
        );
    }
}
