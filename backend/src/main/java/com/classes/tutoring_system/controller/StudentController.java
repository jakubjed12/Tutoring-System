package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.dto.StudentReposnse;
import com.classes.tutoring_system.dto.StudentRequest;
import com.classes.tutoring_system.service.StudentService;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class StudentController {

    private final StudentService service;

    @PostMapping("/api/students")
    public StudentReposnse createStudent(@RequestBody StudentRequest request){
        return service.createStudent(request);
    }

    @DeleteMapping("/api/students/{id}")
    public void deleteStudent(@PathVariable Long id){
        service.removeStudent(id);
    }

    @GetMapping("/api/students/{id}")
    public StudentReposnse getStudentById(@PathVariable Long id){
        return service.getStudentById(id);
    }

    @PutMapping("/api/students/{id}")
    public StudentReposnse updateStudent(@PathVariable Long id, @RequestBody StudentRequest request){
        return service.updateStudent(id, request);
    }
}
