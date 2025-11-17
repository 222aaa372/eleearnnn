import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="w-full min-h-full bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-5xl font-bold mb-6">Transform Learning</h1>
        <p class="text-xl mb-8 max-w-2xl">Welcome to LMS Platform - Your comprehensive Learning Management System</p>
        
        <div class="flex gap-4 mb-20">
          <a routerLink="/login" class="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50">Login</a>
          <a routerLink="/signup" class="px-8 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-400">Sign Up</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div class="bg-white bg-opacity-10 p-6 rounded-lg">
            <h3 class="text-xl font-bold mb-2">Course Management</h3>
            <p>Create and manage courses with modules, lessons, and more</p>
          </div>
          <div class="bg-white bg-opacity-10 p-6 rounded-lg">
            <h3 class="text-xl font-bold mb-2">Progress Tracking</h3>
            <p>Track student progress and engagement in real-time</p>
          </div>
          <div class="bg-white bg-opacity-10 p-6 rounded-lg">
            <h3 class="text-xl font-bold mb-2">Certificates</h3>
            <p>Issue professional certificates upon course completion</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HomeComponent {}
