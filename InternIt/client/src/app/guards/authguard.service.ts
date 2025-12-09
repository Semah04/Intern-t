import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { JwtService } from '../services/jwt.service';

@Injectable({
  providedIn: 'root'
})
export class AuthguardService  implements CanActivate{

  constructor(private jwtService: JwtService, private router: Router) {}

  canActivate(): boolean {
    if (this.jwtService.isAuthentificated) {
      return true; 
        } else {
      this.router.navigate(['/login']); // Rediriger vers la page de connexion
      return false; // Interdire l'accès car l'utilisateur n'est pas authentifié
    }
  }

}
