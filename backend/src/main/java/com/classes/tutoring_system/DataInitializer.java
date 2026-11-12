package com.classes.tutoring_system;

import com.classes.tutoring_system.entities.Lesson;
import com.classes.tutoring_system.entities.Student;
import com.classes.tutoring_system.entities.Tutor;
import com.classes.tutoring_system.enums.Role;
import com.classes.tutoring_system.enums.Status;
import com.classes.tutoring_system.enums.Subject;
import com.classes.tutoring_system.repositories.LessonRepo;
import com.classes.tutoring_system.repositories.StudentRepo;
import com.classes.tutoring_system.repositories.TutorRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final StudentRepo studentRepo;
    private final TutorRepo tutorRepo;
    private final LessonRepo lessonRepo;
    private final PasswordEncoder passwordEncoder;
            @Override                                                                                                                                           
        public void run(String... args) throws Exception {
            if (lessonRepo.count() > 3) {                                                                                                                   
                return;                                                                                                                                     
            }                                                                                                                                               
                                                                                                                                                            
            String defaultPassword = passwordEncoder.encode("password123");                                                                                 

            Student student = studentRepo.findAll().stream().findFirst().orElseGet(() -> {
                Student s = new Student();                                                                                                                  
                s.setEmail("student@test.pl");                                                                                                              
                s.setPassword(defaultPassword);                                                                                                             
                s.setFirstName("Kuba");                                                                                                                     
                s.setLastName("Kowalski");                                                                                                                  
                s.setEducationLevel("Szkoła średnia");                                                                                                      
                s.setRole(Role.STUDENT);
                return studentRepo.save(s);                                                                                                                 
            });                                                                                                                                             

            Tutor tutorMath = new Tutor();
            tutorMath.setEmail("jan.matma@test.pl");                                                                                                        
            tutorMath.setPassword(defaultPassword);                                                                                                         
            tutorMath.setFirstName("Jan");                                                                                                                  
            tutorMath.setLastName("Matematyk");                                                                                                             
            tutorMath.setHourlyRate(new BigDecimal("80.00"));
            tutorMath.setSubjects(List.of(Subject.MATEMATYKA, Subject.FIZYKA));
            tutorMath.setRole(Role.TUTOR);                                                                                                                  
            tutorMath = tutorRepo.save(tutorMath);                                                                                                          
                                                                                                                                                            
            Tutor tutorEnglish = new Tutor();                                                                                                               
            tutorEnglish.setEmail("anna.english@test.pl");                                                                                                  
            tutorEnglish.setPassword(defaultPassword);                                                                                                      
            tutorEnglish.setFirstName("Anna");                                                                                                              
            tutorEnglish.setLastName("Nowak");                                                                                                              
            tutorEnglish.setHourlyRate(new BigDecimal("100.00"));                                                                                           
            tutorEnglish.setSubjects(List.of(Subject.JĘZYK_ANGIELSKI, Subject.JĘZYK_POLSKI));                                                               
            tutorEnglish.setRole(Role.TUTOR);                                                                                                               
            tutorEnglish = tutorRepo.save(tutorEnglish);                                                                                                    
                                                                                                                                                            
            Tutor tutorScience = new Tutor();                                                                                                               
            tutorScience.setEmail("piotr.chemia@test.pl");                                                                                                  
            tutorScience.setPassword(defaultPassword);                                                                                                      
            tutorScience.setFirstName("Piotr");                                                                                                             
            tutorScience.setLastName("Wiśniewski");                                                                                                         
            tutorScience.setHourlyRate(new BigDecimal("90.00"));                                                                                            
            tutorScience.setSubjects(List.of(Subject.CHEMIA, Subject.BIOLOGIA));                                                                            
            tutorScience.setRole(Role.TUTOR);                                                                                                               
            tutorScience = tutorRepo.save(tutorScience);                                                                                                    
                                                                                                                                                            

            List<Lesson> mockLessons = List.of(
                    createLesson("Równania kwadratowe", tutorMath, student, Subject.MATEMATYKA,                                                             
                            LocalDateTime.of(2026, 11, 14, 14, 0), 60, new BigDecimal("80.00"), Status.CONFIRMED),

                    createLesson("Gramatyka angielska - Present Perfect", tutorEnglish, student, Subject.JĘZYK_ANGIELSKI,                                   
                            LocalDateTime.of(2026, 11, 18, 10, 0), 90, new BigDecimal("150.00"), Status.PENDING),                                           

                    createLesson("Zasady dynamiki Newtona", tutorMath, student, Subject.FIZYKA,                                                             
                            LocalDateTime.of(2026, 11, 18, 16, 30), 60, new BigDecimal("80.00"), Status.CONFIRMED),                                         

                    createLesson("Wiązania chemiczne", tutorScience, student, Subject.CHEMIA,                                                               
                            LocalDateTime.of(2026, 11, 23, 12, 0), 45, new BigDecimal("67.50"), Status.CANCELLED),                                          

                    createLesson("Genetyka klasyczna", tutorScience, student, Subject.BIOLOGIA,                                                             
                            LocalDateTime.of(2026, 11, 28, 15, 0), 60, new BigDecimal("90.00"), Status.PENDING)                                             
            );                                                                                                                                              
                                                                                                                                                            
            lessonRepo.saveAll(mockLessons);                                                                                                                

        }                                                                                                                                                   
                                                                                                                                                            
        private Lesson createLesson(String name, Tutor tutor, Student student, Subject subject,                                                             
                                    LocalDateTime startTime, int durationMin, BigDecimal price, Status status) {
            Lesson lesson = new Lesson();                                                                                                                   
            lesson.setName(name);                                                                                                                           
            lesson.setTutor(tutor);                                                                                                                         
            lesson.setStudent(student);                                                                                                                     
            lesson.setSubject(subject);                                                                                                                     
            lesson.setStartTime(startTime);                                                                                                                 
            lesson.setDurationMin(durationMin);                                                                                                             
            lesson.setPrice(price);                                                                                                                         
            lesson.setStatus(status);                                                                                                                       
            return lesson;                                                                                                                                  
        }                                                                                                                                                   
    }            

