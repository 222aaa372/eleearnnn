import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { User } from "../../models";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-white shadow-sm sticky top-0 z-40">
      <nav
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-2">
          <div
            class="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold"
          >
            L
          </div>
          <span class="text-xl font-bold text-gray-900 hidden sm:inline"
            >LMS</span
          >
        </a>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center gap-8">
          <a
            routerLink="/courses"
            class="text-gray-600 hover:text-gray-900 transition-colors"
            >Courses</a
          >
          <a
            *ngIf="currentUser"
            [routerLink]="
              currentUser.role === 'admin'
                ? '/admin/dashboard'
                : '/student/dashboard'
            "
            class="text-gray-600 hover:text-gray-900 transition-colors"
          >
            {{ currentUser.role === "admin" ? "Admin" : "Dashboard" }}
          </a>
        </div>

        <!-- Right side: Auth -->
        <div class="flex items-center gap-4">
          <ng-container *ngIf="!currentUser">
            <a
              routerLink="/login"
              class="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >Login</a
            >
            <a
              routerLink="/signup"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >Sign Up</a
            >
          </ng-container>

          <ng-container *ngIf="currentUser">
            <div class="flex items-center gap-3">
              <a
                routerLink="/profile"
                class="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                <div
                  class="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold"
                >
                  {{ (currentUser.firstName || "U").charAt(0) }}
                </div>
                <span class="hidden sm:inline">{{
                  currentUser.firstName
                }}</span>
              </a>

              <button
                (click)="logout()"
                class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Logout
              </button>
            </div>
          </ng-container>
        </div>
      </nav>
    </header>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
