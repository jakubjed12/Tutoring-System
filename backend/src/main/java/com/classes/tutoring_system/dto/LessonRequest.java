package com.classes.tutoring_system.dto;

import com.classes.tutoring_system.entities.Student;
import com.classes.tutoring_system.entities.Tutor;
import com.classes.tutoring_system.enums.Status;
import com.classes.tutoring_system.enums.Subject;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class LessonRequest {
    private String name;
    private Long tutorId;
    private Long studentId;
    private Subject subject;
    private int durationMin;
    private LocalDateTime startTime;
    private BigDecimal price;
}
