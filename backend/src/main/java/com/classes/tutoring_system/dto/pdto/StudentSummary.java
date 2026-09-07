package com.classes.tutoring_system.dto.pdto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class StudentSummary {
    private Long id;
    private String firstName;
    private String lastName;
}
