package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.entities.Student;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import com.classes.tutoring_system.repositories.StudentRepo;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class HealthController {
    private final StudentRepo studentRepo;

    @GetMapping("/api/health")
    public String health(){
        return "Is Ok";
    }
    @GetMapping("/api/test-repo")
    public List<Student> studentList() {
        Student s = new Student();
        s.setPassword("12312dssad");
        s.setFirstName("Jan");
        s.setLastName("Kowalski");
        s.setEmail("jan.kowalski@test.pl");
        s.setEducationLevel("Wyższe");
        studentRepo.save(s);
        return studentRepo.findAll();
    }
}
