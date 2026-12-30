package com.wtn.producer;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentEventController {

    private static final String TOPIC = "student-events";
    private final KafkaTemplate<String, String> kafkaTemplate;

    public StudentEventController(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody Map<String, Object> student) {
        String key = String.valueOf(student.getOrDefault("studentId", "unknown"));
        String message = "REGISTERED|" + key + "|" + student.get("studentName") + "|" + student.get("department");
        kafkaTemplate.send(TOPIC, key, message);
        return Map.of("status", "published", "topic", TOPIC, "event", message);
    }
}
