package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.dto.LessonRequest;
import com.classes.tutoring_system.dto.LessonResponse;
import com.classes.tutoring_system.enums.Status;
import com.classes.tutoring_system.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class LessonController {

    private final LessonService service;

    @PostMapping("/api/lesson")
    public LessonResponse createLesson(@RequestBody LessonRequest request){
        return service.createLesson(request);
    }

    @DeleteMapping("/api/lesson/{id}")
    public void removeLesson(@PathVariable Long id){
        service.removeLesson(id);
    }

    @GetMapping("/api/lesson/{id}")
    public LessonResponse getLessonById(@PathVariable Long id){
        return service.getLessonById(id);
    }

    @PutMapping("/api/lesson/{id}")
    public LessonResponse updateLesson(@RequestBody LessonRequest request, @PathVariable Long id){
        return service.updateLesson(request, id);
    }
    @GetMapping("/api/lesson/student/{studentId}")
    public List<LessonResponse> getLessonByStudentId(@PathVariable Long studentId){
        return service.findLessonByStudentId(studentId);
    }
    @GetMapping("/api/lesson/tutor/{tutorId}")
    public List<LessonResponse> getLessonByTutorId(@PathVariable Long tutorId){
        return service.findLessonByTutorId(tutorId);
    }
    @PatchMapping("/api/lesson/{id}/status")
    public LessonResponse updateLessonStatus(@PathVariable Long id, @RequestParam Status status){
        return service.updateLessonStatus(id, status);
    }

}
