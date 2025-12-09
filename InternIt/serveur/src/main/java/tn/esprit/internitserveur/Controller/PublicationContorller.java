package tn.esprit.internitserveur.Controller;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Publication;
import tn.esprit.internitserveur.Service.PublicationService;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/api/publication")
public class PublicationContorller {
    private PublicationService publicationService;
    @GetMapping("pub")
    public List<Publication> retrievePub(){
        return publicationService.retreivePublications();
    }
    @PostMapping("addpub")
    public Publication addPub(@RequestBody Publication publication){
        return publicationService.addPublication(publication);
    }
    @PutMapping("updatepub")
    public Publication updatePub(@RequestBody Publication publication){
        return publicationService.updatePublication(publication);
    }

    @GetMapping("{idPublication}")
    public Publication retrievePub(@PathVariable Integer idPublication){
        return publicationService.retreivePublication(idPublication);
    }


    @DeleteMapping("{idPublication}")
    public void removePub(@PathVariable Integer idPublication){
        publicationService.deletePublication(idPublication);
    }

}
