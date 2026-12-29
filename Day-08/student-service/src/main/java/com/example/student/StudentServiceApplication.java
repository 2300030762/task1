package com.example.student;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
@SpringBootApplication(scanBasePackages = {"controller","model","repository","service","com.example.student"})
@EnableJpaRepositories(basePackages = "repository")
@EntityScan(basePackages = "model")
public class StudentServiceApplication {
    public static void main(String[] args) { SpringApplication.run(StudentServiceApplication.class, args); }
}
