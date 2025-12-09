package tn.esprit.internitserveur.Controller;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import tn.esprit.internitserveur.Dto.ReactionDto;
import tn.esprit.internitserveur.Entity.Reaction;
import tn.esprit.internitserveur.Service.ReactionService;
import tn.esprit.internitserveur.Service.ReactionServiceImp;

@RestController
@RequestMapping("/react/")
@RequiredArgsConstructor
public class ReactionController {
    @Autowired
    private  final  ReactionServiceImp reactionServiceImp;

    @PostMapping()
    ResponseEntity<?> react(@RequestBody ReactionDto reaction){
        System.out.println("hello from the controller");
        return  this.reactionServiceImp.react(reaction);
    }
    @GetMapping("{idPost}")
    ResponseEntity<?> getAllPostReactions(@PathVariable("idPost") Integer id){
        return this.reactionServiceImp.getAllPostReactions(id);
    }
    @PostMapping("remove")
    ResponseEntity<?> unreact(@RequestBody ReactionDto reaction){
        return this.reactionServiceImp.unreact(reaction);
    }
}
