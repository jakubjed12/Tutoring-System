package com.classes.tutoring_system.dto;

import com.classes.tutoring_system.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class TutorResponse {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private List<String> subjects;
    private BigDecimal hourlyRate;
    private Role role;

}
