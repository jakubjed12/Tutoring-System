package com.classes.tutoring_system.repositories;

import com.classes.tutoring_system.entities.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface LessonRepo extends JpaRepository<Lesson, Long> {
    List<Lesson> findByTutorId(Long tutorId);
    List<Lesson> findByStudentId(Long StudentId);
}
