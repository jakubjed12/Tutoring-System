package com.classes.tutoring_system.entities;

import com.classes.tutoring_system.Role;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "students")
@Getter
@Setter
@NoArgsConstructor
public class Student extends User{

    @Column(nullable = false)
    private String educationLevel;




}
