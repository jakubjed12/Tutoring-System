package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.dto.StudentResponse;
import com.classes.tutoring_system.dto.StudentRequest;
import com.classes.tutoring_system.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class StudentController {

    private final StudentService service;

    @PostMapping("/api/students")
    public StudentResponse createStudent(@RequestBody StudentRequest request){
        return service.createStudent(request);
    }

    @DeleteMapping("/api/students/{id}")
    public void deleteStudent(@PathVariable Long id){
        service.removeStudent(id);
    }

    @GetMapping("/api/students/{id}")
    public StudentResponse getStudentById(@PathVariable Long id){
        return service.getStudentById(id);
    }

    @PutMapping("/api/students/{id}")
    public StudentResponse updateStudent(@PathVariable Long id, @RequestBody StudentRequest request){
        return service.updateStudent(id, request);
    }

    @GetMapping("/api/students")
    public List<StudentResponse> getAllStudents(){
        return service.getAllStudents();
    }
}
