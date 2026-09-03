package com.classes.tutoring_system.service;

import com.classes.tutoring_system.Role;
import com.classes.tutoring_system.dto.StudentReposnse;
import com.classes.tutoring_system.dto.StudentRequest;
import com.classes.tutoring_system.entities.Student;
import com.classes.tutoring_system.repositories.StudentRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepo studentRepo;
    private final PasswordEncoder encoder;

    public StudentReposnse createStudent(StudentRequest request){
        Student s = new Student();
        s.setEmail(request.getEmail());
        s.setPassword(encoder.encode(request.getPassword()));
        s.setFirstName(request.getFirstName());
        s.setLastName(request.getLastName());
        s.setEducationLevel(request.getEducationLevel());
        s.setRole(Role.STUDENT);
        Student saved = studentRepo.save(s);
        StudentReposnse response = new StudentReposnse(saved.getId(), saved.getEmail(), saved.getFirstName(), saved.getLastName(), saved.getEducationLevel(), saved.getRole());

        return response;
    }

    public void removeStudent(Long id){
        studentRepo.deleteById(id);
    }

    public StudentReposnse getStudentById(Long id){
        Student s = studentRepo.findById(id).orElseThrow();
        StudentReposnse reposnse = new StudentReposnse(s.getId(), s.getEmail(),s.getFirstName(), s.getLastName(), s.getEducationLevel(), s.getRole());
        return reposnse;

    }


    public StudentReposnse updateStudent(Long id, StudentRequest request){
        Student s = studentRepo.findById(id).orElseThrow();
        s.setEmail(request.getEmail());
        s.setPassword(encoder.encode(request.getPassword()));
        s.setFirstName(request.getFirstName());
        s.setLastName(request.getLastName());
        s.setEducationLevel(request.getEducationLevel());

        Student saved = studentRepo.save(s);
        StudentReposnse reposnse = new StudentReposnse(saved.getId(), saved.getEmail(), saved.getFirstName(), saved.getLastName(), saved.getEducationLevel(), saved.getRole());
        return reposnse;

    }
}
