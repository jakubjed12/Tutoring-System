package com.classes.tutoring_system.entities;

import com.classes.tutoring_system.enums.Status;
import com.classes.tutoring_system.enums.Subject;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name="Lesson")
@Getter
@Setter
@NoArgsConstructor
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    @ManyToOne
    @JoinColumn(name = "tutor_id")
    private Tutor tutor;
    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;
    @Column(nullable = false)
    private String name;
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Subject subject;
    @Column(nullable = false)
    private int durationMin;
    @Column(nullable = false)
    private LocalDateTime startTime;
    @Column(nullable = false)
    private BigDecimal price;
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Status status;

}
