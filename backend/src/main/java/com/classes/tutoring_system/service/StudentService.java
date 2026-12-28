package com.classes.tutoring_system.service;

import com.classes.tutoring_system.enums.Role;
import com.classes.tutoring_system.dto.StudentResponse;
import com.classes.tutoring_system.dto.StudentRequest;
import com.classes.tutoring_system.entities.Student;
import com.classes.tutoring_system.repositories.StudentRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepo studentRepo;
    private final PasswordEncoder encoder;

    public StudentResponse createStudent(StudentRequest request){
        Student s = new Student();
        s.setEmail(request.getEmail());
        s.setPassword(encoder.encode(request.getPassword()));
        s.setFirstName(request.getFirstName());
        s.setLastName(request.getLastName());
        s.setEducationLevel(request.getEducationLevel());
        s.setRole(Role.STUDENT);
        Student saved = studentRepo.save(s);
        StudentResponse response = new StudentResponse(saved.getId(), saved.getEmail(), saved.getFirstName(), saved.getLastName(), saved.getEducationLevel(), saved.getRole());

        return response;
    }

    public void removeStudent(Long id){
        studentRepo.deleteById(id);
    }

    public StudentResponse getStudentById(Long id){
        Student s = studentRepo.findById(id).orElseThrow();
        StudentResponse reposnse = new StudentResponse(s.getId(), s.getEmail(),s.getFirstName(), s.getLastName(), s.getEducationLevel(), s.getRole());
        return reposnse;

    }


    public StudentResponse updateStudent(Long id, StudentRequest request){
        Student s = studentRepo.findById(id).orElseThrow();
        s.setEmail(request.getEmail());
        if(request.getPassword() != null && !request.getPassword().isBlank()){
        s.setPassword(encoder.encode(request.getPassword()));
        }
        s.setFirstName(request.getFirstName());
        s.setLastName(request.getLastName());
        s.setEducationLevel(request.getEducationLevel());

        Student saved = studentRepo.save(s);
        StudentResponse reposnse = new StudentResponse(saved.getId(), saved.getEmail(), saved.getFirstName(), saved.getLastName(), saved.getEducationLevel(), saved.getRole());
        return reposnse;

    }

    public List<StudentResponse> getAllStudents(){
        return studentRepo.findAll().stream().map(this::toResponse).toList();
    }

    private StudentResponse toResponse(Student s){
        return (new StudentResponse(s.getId(), s.getEmail(), s.getFirstName(), s.getLastName(), s.getEducationLevel(), s.getRole()));
    }
}
