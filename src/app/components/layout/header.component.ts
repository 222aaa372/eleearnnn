import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2">
          <a routerLink="/" class="flex items-center gap-2 group">
            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold group-hover:shadow-lg transition-shadow">
              L
            </div>
            <span class="text-xl font-bold text-gray-900 hidden sm:inline">LMS</span>
          </a>
        </div>

        <!-- Navigation Links (desktop) -->
        <div class="hidden md:flex items-center gap-8">
          <a *ngIf="!currentUser" routerLink="/courses" class="text-gray-600 hover:text-gray-900 transition-colors">Courses</a>
          <a *ngIf="currentUser && currentUser.role === 'student'" routerLink="/student/dashboard" class="text-gray-600 hover:text-gray-900 transition-colors">Dashboard</a>
          <a *ngIf="currentUser && currentUser.role === 'student'" routerLink="/student/courses" class="text-gray-600 hover:text-gray-900 transition-colors">My Courses</a>
          <a *ngIf="currentUser && currentUser.role === 'admin'" routerLink="/admin/dashboard" class="text-gray-600 hover:text-gray-900 transition-colors">Admin</a>
        </div>

        <!-- Right side: Auth or User Menu -->
        <div class="flex items-center gap-4">
          <div *ngIf="currentUser" class="flex items-center gap-3">
            <span class="hidden sm:inline text-sm text-gray-600">{{ currentUser.firstName }}</span>
            <button (click)="toggleMenu()" class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white text-sm font-bold hover:shadow-md transition-all">
              {{ currentUser.firstName.charAt(0) }}
            </button>
          </div>

          <div *ngIf="!currentUser" class="flex items-center gap-2">
            <a routerLink="/login" class="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">Login</a>
            <a routerLink="/signup" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">Sign Up</a>
          </div>
        </div>

        <!-- Mobile menu button -->
        <button (click)="toggleMenu()" class="md:hidden p-2 hover:bg-gray-100 rounded-lg">
          <svg *ngIf="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
          <svg *ngIf="menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </nav>

      <!-- User Menu Dropdown -->
      <div *ngIf="menuOpen && currentUser" class="bg-white border-t border-gray-200 px-4 py-2">
        <a routerLink="/profile" (click)="toggleMenu()" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Profile</a>
        <a routerLink="/settings" (click)="toggleMenu()" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Settings</a>
        <button (click)="logout()" class="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded transition-colors">Logout</button>
      </div>

      <!-- Mobile Navigation Menu -->
      <div *ngIf="menuOpen && !currentUser" class="bg-white border-t border-gray-200 px-4 py-2 md:hidden">
        <a routerLink="/courses" (click)="toggleMenu()" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition-colors">Courses</a>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  menuOpen = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  logout(): void {
    this.authService.logout();
    this.menuOpen = false;
  }
}
