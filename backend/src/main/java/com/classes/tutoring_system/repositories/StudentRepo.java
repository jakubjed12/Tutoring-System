package com.classes.tutoring_system.repositories;

import com.classes.tutoring_system.entities.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepo extends JpaRepository<Student, Long> {

}
