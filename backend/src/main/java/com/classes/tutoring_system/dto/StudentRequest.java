package com.classes.tutoring_system.dto;


import com.classes.tutoring_system.enums.Role;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
public class StudentRequest {
    private String email;
    private String password;
    private String firstName;
    private String lastName;
    private String educationLevel;
    private Role role;

}
