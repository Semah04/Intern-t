package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tn.esprit.internitserveur.Entity.Messagerie;
import tn.esprit.internitserveur.Service.MessagerieService;

@RestController
@AllArgsConstructor
@RequestMapping("/api/messageries")
public class MessagerieController {
    MessagerieService messagerieService;
    @PostMapping("/add")
    public Messagerie createMessagerie(@RequestBody Messagerie messagerie) {
               return messagerieService.addMessagerie(messagerie);
    }
}
