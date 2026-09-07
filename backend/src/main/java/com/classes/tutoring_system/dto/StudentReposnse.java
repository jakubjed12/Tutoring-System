package com.classes.tutoring_system.dto;

import com.classes.tutoring_system.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class StudentReposnse {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private String educationLevel;
    private Role role;
}
