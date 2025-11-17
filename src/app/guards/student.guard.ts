import { Injectable } from "@angular/core";
import {
  Router,
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from "@angular/router";
import { AuthService } from "../services/auth.service";

@Injectable({
  providedIn: "root",
})
export class StudentGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): boolean {
    if (this.authService.isAuthenticated() && this.authService.isStudent()) {
      return true;
    }

    if (!this.authService.isAuthenticated()) {
      this.router.navigate(["/login"]);
    } else if (this.authService.isAdmin()) {
      this.router.navigate(["/admin/dashboard"]);
    }
    return false;
  }
}
