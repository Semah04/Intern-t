package tn.esprit.internitserveur.Entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.format.annotation.DateTimeFormat;

import java.sql.Time;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Date;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Rendezvous {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer idRendezvous;

    @Column(name = "title")
    private String title;

    @Column(name = "description")
    private String description;

    @Column(name = "location")
    private String location;

    @Column(name = "startDate")
    private LocalDate startDate;

    @Column(name = "startTime")
    private LocalTime startTime;

    @Column(name = "endDate")
    private LocalDate endDate;

    @Column(name = "endTime")
    private LocalTime endTime;

    @ElementCollection
    private List<String> participants;

    @Column(name = "organizer")
    private String organizer;

    @Enumerated(EnumType.STRING)
    private RendezvousStatus status;  // SCHEDULED, CANCELED, COMPLETED

    @Enumerated(EnumType.STRING)
    private RendezvousReminder reminder;  // NONE, FIVE_MINUTES, TEN_MINUTES, THIRTY_MINUTES, ONE_HOUR, ONE_DAY

    @Column(name = "createdAt")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;

    @Column(name = "updatedAt")
    private LocalDateTime updatedAt;

    @Column(name = "associatedInternship")
    private String associatedInternship;


    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn
    User user;

//    @OneToOne(fetch = FetchType.EAGER, cascade = CascadeType.ALL)
//    @JoinColumn
//    Reponse reponse;


    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

}
