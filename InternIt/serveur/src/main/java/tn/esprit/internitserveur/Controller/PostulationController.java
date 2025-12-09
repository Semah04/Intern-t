package tn.esprit.internitserveur.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Entity.Postulation;
import tn.esprit.internitserveur.Entity.Publication;
import tn.esprit.internitserveur.Service.PostulationService;

import java.util.List;

@RestController
@RequestMapping("/api/postulation")
public class PostulationController {
    @Autowired
    private PostulationService postulationService;
    @PostMapping("addpost/{idoffre}")
    public Postulation addPost(@RequestBody Postulation postulation,@PathVariable Integer idoffre ){
        return postulationService.addPost(postulation,idoffre);
    }
    @GetMapping("{iduser}")
    public List<Postulation> retrievePost(@PathVariable Integer iduser){
        return null;
    }
}
