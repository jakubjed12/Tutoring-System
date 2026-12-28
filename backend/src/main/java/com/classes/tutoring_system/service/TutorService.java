package com.classes.tutoring_system.service;

import com.classes.tutoring_system.enums.Role;
import com.classes.tutoring_system.dto.TutorRequest;
import com.classes.tutoring_system.dto.TutorResponse;
import com.classes.tutoring_system.entities.Tutor;
import com.classes.tutoring_system.repositories.TutorRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TutorService {

    private final TutorRepo tutorRepo;
    private final PasswordEncoder passwordEncoder;

    public TutorResponse createTutor(TutorRequest request){
        Tutor t = new Tutor();
        t.setEmail(request.getEmail());
        t.setPassword(passwordEncoder.encode(request.getPassword()));
        t.setFirstName(request.getFirstName());
        t.setLastName(request.getLastName());
        t.setSubjects(request.getSubjects());
        t.setHourlyRate(request.getHourlyRate());
        t.setRole(Role.TUTOR);
        Tutor saved = tutorRepo.save(t);
        TutorResponse response = new TutorResponse(saved.getId(), saved.getEmail(), saved.getFirstName(), saved.getLastName(), saved.getSubjects(), saved.getHourlyRate(), saved.getRole());

        return response;
    }

    public void removeTutor(Long id){
        tutorRepo.deleteById(id);
    }

    public TutorResponse getTutorById(Long id){
        Tutor t = tutorRepo.findById(id).orElseThrow();
        TutorResponse reposnse = new TutorResponse(t.getId(), t.getEmail(),t.getFirstName(), t.getLastName(), t.getSubjects(), t.getHourlyRate(), t.getRole());
        return reposnse;

    }


    public TutorResponse updateTutor(Long id, TutorRequest request){
        Tutor t = tutorRepo.findById(id).orElseThrow();
        t.setEmail(request.getEmail());
        if(request.getPassword() != null && !request.getPassword().isBlank()){
        t.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        t.setFirstName(request.getFirstName());
        t.setLastName(request.getLastName());
        t.setSubjects(request.getSubjects());
        t.setHourlyRate(request.getHourlyRate());

        Tutor saved = tutorRepo.save(t);
        TutorResponse reposnse = new TutorResponse(saved.getId(), saved.getEmail(), saved.getFirstName(), saved.getLastName(), saved.getSubjects(), saved.getHourlyRate(), saved.getRole());
        return reposnse;

    }

    public List<TutorResponse> getAllTutors(){
        return tutorRepo.findAll().stream().map(this::toResponse).toList();
    }

    private TutorResponse toResponse(Tutor t){
        return new TutorResponse(t.getId(), t.getEmail(), t.getFirstName(), t.getLastName(), t.getSubjects(), t.getHourlyRate(), t.getRole());

    }


}
