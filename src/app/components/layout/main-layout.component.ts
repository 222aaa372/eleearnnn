import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent],
  template: `
    <div class="w-full h-full flex flex-col bg-gray-50">
      <div class="bg-white shadow-sm sticky top-0 z-40">
        <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a routerLink="/" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold">
              L
            </div>
            <span class="text-xl font-bold text-gray-900 hidden sm:inline">LMS</span>
          </a>
          <div class="text-gray-600">Menu Items</div>
        </nav>
      </div>
      <main class="flex-1 w-full overflow-auto">
        <router-outlet></router-outlet>
      </main>
      <footer class="bg-gray-900 text-gray-300 py-12 w-full">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 class="text-white font-bold mb-4">About</h3>
              <p class="text-sm">Leading Learning Management System for educators and learners.</p>
            </div>
            <div>
              <h3 class="text-white font-bold mb-4">Product</h3>
              <ul class="space-y-2 text-sm">
                <li><a href="#" class="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 class="text-white font-bold mb-4">Company</h3>
              <ul class="space-y-2 text-sm">
                <li><a href="#" class="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 class="text-white font-bold mb-4">Legal</h3>
              <ul class="space-y-2 text-sm">
                <li><a href="#" class="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div class="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2024 LMS Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
  `]
})
export class MainLayoutComponent {}
