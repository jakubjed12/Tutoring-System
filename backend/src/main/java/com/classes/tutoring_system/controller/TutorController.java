package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.dto.TutorRequest;
import com.classes.tutoring_system.dto.TutorResponse;
import com.classes.tutoring_system.repositories.TutorRepo;
import com.classes.tutoring_system.service.TutorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class TutorController {
    private final TutorService tutorService;


    @PostMapping("/api/tutors")
    public TutorResponse createTutor(@RequestBody TutorRequest request){
        return tutorService.createTutor(request);
    }
    @DeleteMapping("/api/tutors/{id}")
    public void deleteTutor(@PathVariable  Long id){
        tutorService.removeTutor(id);
    }
    @GetMapping("/api/tutors/{id}")
    public TutorResponse getTutorById(@PathVariable Long id){
        return tutorService.getTutorById(id);
    }
    @PutMapping("/api/tutors/{id}")
    public TutorResponse updateTutor(@RequestBody TutorRequest request, @PathVariable Long id){
        return tutorService.updateTutor(id, request);
    }
    @GetMapping("/api/tutors")
    public List<TutorResponse> getAllTutors(){
        return tutorService.getAllTutors();
    }
}
