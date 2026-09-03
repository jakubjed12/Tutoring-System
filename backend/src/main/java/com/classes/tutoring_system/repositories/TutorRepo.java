package com.classes.tutoring_system.repositories;

import com.classes.tutoring_system.entities.Tutor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TutorRepo extends JpaRepository<Tutor, Long> {
}
