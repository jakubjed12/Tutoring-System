package com.classes.tutoring_system.dto;

import com.classes.tutoring_system.dto.pdto.StudentSummary;
import com.classes.tutoring_system.dto.pdto.TutorSummary;
import com.classes.tutoring_system.entities.Student;
import com.classes.tutoring_system.entities.Tutor;
import com.classes.tutoring_system.enums.Status;
import com.classes.tutoring_system.enums.Subject;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@RequiredArgsConstructor
public class LessonResponse {
    private final Long id;
    private final String name;
    private final TutorSummary tutorSummary;
    private final StudentSummary studentSummary;
    private final Subject subject;
    private final int durationMin;
    private final LocalDateTime startTime;
    private final BigDecimal price;
    private final Status status;
}
