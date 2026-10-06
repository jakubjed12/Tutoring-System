package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.dto.LessonRequest;
import com.classes.tutoring_system.dto.LessonResponse;
import com.classes.tutoring_system.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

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
}
