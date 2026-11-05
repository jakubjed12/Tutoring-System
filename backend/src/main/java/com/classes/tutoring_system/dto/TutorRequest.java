package com.classes.tutoring_system.dto;

import com.classes.tutoring_system.enums.Role;
import com.classes.tutoring_system.enums.Subject;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.classes.tutoring_system.entities.Tutor;

@Getter
@Setter
@NoArgsConstructor
public class TutorRequest {
    private String email;
    private String password;
    private String firstName;
    private String lastName;
    private List<Subject> subjects = new ArrayList<>();
    private BigDecimal hourlyRate;
    private Role role;

}
