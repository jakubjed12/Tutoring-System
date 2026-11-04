package com.classes.tutoring_system.entities;

import com.classes.tutoring_system.enums.Subject;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tutors")
@Getter
@Setter
@NoArgsConstructor
public class Tutor extends User{


    @ElementCollection(targetClass = Subject.class)                                                                                                         
    @CollectionTable(name = "tutor_subjects", joinColumns = @JoinColumn(name = "tutor_id"))                                                                 
    @Enumerated(EnumType.STRING)                                                                                                                            
    @Column(name = "subject")   
    private List<Subject> subjects = new ArrayList<>();      

    @Column(nullable = false)
    private BigDecimal hourlyRate;
}
