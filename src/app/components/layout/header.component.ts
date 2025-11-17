import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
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
            *ngIf="currentUser?.role === 'admin'"
            routerLink="/admin/dashboard"
            class="text-gray-600 hover:text-gray-900 transition-colors"
            >Admin</a
          >
        </div>

        <!-- Right side: Auth -->
        <div class="flex items-center gap-4">
          <ng-container *ngIf="!isAuthenticated">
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

          <ng-container *ngIf="isAuthenticated && currentUser">
            <div class="flex items-center gap-3">
              <div class="text-right">
                <p class="text-sm font-medium text-gray-900">
                  {{ currentUser.firstName }} {{ currentUser.lastName }}
                </p>
                <p class="text-xs text-gray-500 capitalize">
                  {{ currentUser.role }}
                </p>
              </div>
              <div
                class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-sm"
              >
                {{ currentUser.firstName.charAt(0) }}
              </div>
            </div>
            <button
              (click)="logout()"
              class="px-4 py-2 text-red-600 hover:text-red-700 font-medium transition-colors"
            >
              Logout
            </button>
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
  isAuthenticated = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
