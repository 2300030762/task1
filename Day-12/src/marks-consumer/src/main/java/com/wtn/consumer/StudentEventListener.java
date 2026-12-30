package com.wtn.consumer;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Component
@RestController
public class StudentEventListener {

    private final List<String> receivedEvents = new CopyOnWriteArrayList<>();

    @KafkaListener(topics = "student-events", groupId = "marks-service-group")
    public void consume(String message) {
        receivedEvents.add(message);
        System.out.println("Marks Service received event: " + message);
    }

    @GetMapping("/marks/events")
    public List<String> getReceivedEvents() {
        return receivedEvents;
    }
}
