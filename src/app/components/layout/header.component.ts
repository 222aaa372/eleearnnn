import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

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
            routerLink="/admin/dashboard"
            class="text-gray-600 hover:text-gray-900 transition-colors"
            >Admin</a
          >
        </div>

        <!-- Right side: Auth -->
        <div class="flex items-center gap-4">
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
export class HeaderComponent {}
