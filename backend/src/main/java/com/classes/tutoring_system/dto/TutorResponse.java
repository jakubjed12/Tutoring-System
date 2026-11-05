package com.classes.tutoring_system.dto;

import com.classes.tutoring_system.enums.Role;
import com.classes.tutoring_system.enums.Subject;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import com.classes.tutoring_system.entities.Tutor;


import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class TutorResponse {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private List<Subject> subjects;
    private BigDecimal hourlyRate;
    private Role role;

}
