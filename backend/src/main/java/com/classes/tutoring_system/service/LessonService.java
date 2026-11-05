package com.classes.tutoring_system.service;

import com.classes.tutoring_system.dto.LessonRequest;
import com.classes.tutoring_system.dto.LessonResponse;
import com.classes.tutoring_system.dto.pdto.StudentSummary;
import com.classes.tutoring_system.dto.pdto.TutorSummary;
import com.classes.tutoring_system.entities.Lesson;
import com.classes.tutoring_system.entities.Student;
import com.classes.tutoring_system.entities.Tutor;
import com.classes.tutoring_system.enums.Status;
import com.classes.tutoring_system.repositories.LessonRepo;
import com.classes.tutoring_system.repositories.StudentRepo;
import com.classes.tutoring_system.repositories.TutorRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonService {
    private final LessonRepo lessonRepo;
    private final TutorRepo tutorRepo;
    private final StudentRepo studentRepo;

    public LessonResponse createLesson(LessonRequest request){
        Tutor tutor = tutorRepo.findById(request.getTutorId()).orElseThrow();
        Student student = studentRepo.findById(request.getStudentId()).orElseThrow();
        Lesson l = new Lesson();
        l.setName(request.getName());
        l.setTutor(tutor);
        l.setStudent(student);
        l.setSubject(request.getSubject());
        l.setPrice(request.getPrice());
        l.setStatus(Status.PENDING);
        l.setDurationMin(request.getDurationMin());
        l.setStartTime(request.getStartTime());
        Lesson saved = lessonRepo.save(l);

        TutorSummary tutorSummary = new TutorSummary(saved.getTutor().getId(), saved.getTutor().getFirstName(), saved.getTutor().getLastName());
        StudentSummary studentSummary = new StudentSummary(saved.getStudent().getId(), saved.getStudent().getFirstName(), saved.getStudent().getLastName());

        LessonResponse response = new LessonResponse(saved.getId(), saved.getName(), tutorSummary, studentSummary, saved.getSubject(), saved.getDurationMin(), saved.getStartTime(), saved.getPrice(), saved.getStatus());
        return response;
    }

    public void removeLesson(Long id){
        lessonRepo.deleteById(id);
    }

    public LessonResponse getLessonById(Long id){
        Lesson l = lessonRepo.findById(id).orElseThrow();
        TutorSummary tutorSummary = new TutorSummary(l.getTutor().getId(), l.getTutor().getFirstName(), l.getTutor().getLastName());
        StudentSummary studentSummary = new StudentSummary(l.getStudent().getId(), l.getStudent().getFirstName(), l.getStudent().getLastName());

        LessonResponse response = new LessonResponse(l.getId(), l.getName(), tutorSummary, studentSummary, l.getSubject(), l.getDurationMin(), l.getStartTime(), l.getPrice(), l.getStatus());
        return response;

    }

    public LessonResponse updateLesson(LessonRequest request, Long id){
        Lesson l = lessonRepo.findById(id).orElseThrow();
        Tutor tutor = tutorRepo.findById(request.getTutorId()).orElseThrow();
        Student student = studentRepo.findById(request.getStudentId()).orElseThrow();
        l.setName(request.getName());
        l.setTutor(tutor);
        l.setStudent(student);
        l.setSubject(request.getSubject());
        l.setPrice(request.getPrice());
        l.setDurationMin(request.getDurationMin());
        l.setStartTime(request.getStartTime());
        Lesson saved = lessonRepo.save(l);

        TutorSummary tutorSummary = new TutorSummary(saved.getTutor().getId(), saved.getTutor().getFirstName(), saved.getTutor().getLastName());
        StudentSummary studentSummary = new StudentSummary(saved.getStudent().getId(), saved.getStudent().getFirstName(), saved.getStudent().getLastName());

        LessonResponse response = new LessonResponse(saved.getId(), saved.getName(), tutorSummary, studentSummary, saved.getSubject(), saved.getDurationMin(), saved.getStartTime(), saved.getPrice(), saved.getStatus());
        return response;

    }

    public List<LessonResponse> findLessonByStudentId(Long studentid){
        return lessonRepo.findByStudentId(studentid).stream().map(this::toResponse).toList();
    }
    public List<LessonResponse> findLessonByTutorId(Long tutorid){
        return lessonRepo.findByTutorId(tutorid).stream().map(this::toResponse).toList();
    }
    public LessonResponse updateLessonStatus(Long id, Status status){
        Lesson l = lessonRepo.findById(id).orElseThrow();
        l.setStatus(status);
        Lesson saved = lessonRepo.save(l);
        return toResponse(l);
    }


    public LessonResponse toResponse(Lesson l){
        TutorSummary tutorSummary = new TutorSummary(l.getTutor().getId(), l.getTutor().getFirstName(), l.getTutor().getLastName());
        StudentSummary studentSummary = new StudentSummary(l.getStudent().getId(), l.getStudent().getFirstName(), l.getStudent().getLastName());
        return (new LessonResponse(l.getId(), l.getName(), tutorSummary, studentSummary, l.getSubject(), l.getDurationMin(), l.getStartTime(), l.getPrice(), l.getStatus()));
    }
}
