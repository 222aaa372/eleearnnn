import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Welcome Header -->
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900">Welcome back, {{ currentUser?.firstName }}! 👋</h1>
          <p class="text-gray-600 mt-2">Continue your learning journey</p>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <!-- Stat Card 1 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-blue-600">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">Enrolled Courses</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">5</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747S17.5 6.253 12 6.253z"></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Stat Card 2 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-green-600">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">Completed</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">2</p>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Stat Card 3 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-purple-600">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">In Progress</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">3</p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Stat Card 4 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-orange-600">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">Certificates</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">2</p>
              </div>
              <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Two Column Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2">
            <!-- Continue Learning Section -->
            <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-900">Continue Learning</h2>
                <a href="#" class="text-blue-600 hover:text-blue-700 font-medium text-sm">View All</a>
              </div>

              <div class="space-y-4">
                <!-- Course Item 1 -->
                <div class="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
                  <div class="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg"></div>
                  <div class="flex-1">
                    <h3 class="font-bold text-gray-900">Advanced Web Development</h3>
                    <p class="text-sm text-gray-600 mt-1">Module 3 of 8 • 45% complete</p>
                    <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-blue-600 h-2 rounded-full" style="width: 45%"></div>
                    </div>
                  </div>
                  <div class="flex-shrink-0">
                    <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">Continue</button>
                  </div>
                </div>

                <!-- Course Item 2 -->
                <div class="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
                  <div class="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-lg"></div>
                  <div class="flex-1">
                    <h3 class="font-bold text-gray-900">Digital Marketing Fundamentals</h3>
                    <p class="text-sm text-gray-600 mt-1">Module 2 of 6 • 30% complete</p>
                    <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-green-600 h-2 rounded-full" style="width: 30%"></div>
                    </div>
                  </div>
                  <div class="flex-shrink-0">
                    <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">Continue</button>
                  </div>
                </div>

                <!-- Course Item 3 -->
                <div class="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
                  <div class="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg"></div>
                  <div class="flex-1">
                    <h3 class="font-bold text-gray-900">Python for Data Science</h3>
                    <p class="text-sm text-gray-600 mt-1">Module 5 of 10 • 60% complete</p>
                    <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-purple-600 h-2 rounded-full" style="width: 60%"></div>
                    </div>
                  </div>
                  <div class="flex-shrink-0">
                    <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">Continue</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Browse More Courses -->
            <div class="bg-white rounded-xl shadow-sm p-6">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-900">Recommended for You</h2>
                <a routerLink="/student/courses" class="text-blue-600 hover:text-blue-700 font-medium text-sm">Browse All</a>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Course Card 1 -->
                <div class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all">
                  <div class="h-32 bg-gradient-to-br from-orange-400 to-orange-600"></div>
                  <div class="p-4">
                    <h3 class="font-bold text-gray-900">UI/UX Design Masterclass</h3>
                    <p class="text-sm text-gray-600 mt-1">Learn modern design principles</p>
                    <div class="mt-4 flex items-center justify-between">
                      <span class="text-sm text-gray-600">★★★★★ (245)</span>
                      <button class="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">Enroll</button>
                    </div>
                  </div>
                </div>

                <!-- Course Card 2 -->
                <div class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all">
                  <div class="h-32 bg-gradient-to-br from-red-400 to-red-600"></div>
                  <div class="p-4">
                    <h3 class="font-bold text-gray-900">Mobile App Development</h3>
                    <p class="text-sm text-gray-600 mt-1">Build iOS and Android apps</p>
                    <div class="mt-4 flex items-center justify-between">
                      <span class="text-sm text-gray-600">★★★★☆ (180)</span>
                      <button class="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">Enroll</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <!-- Notifications -->
            <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
                Recent Notifications
              </h3>
              <div class="space-y-3">
                <div class="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                  <p class="text-sm font-medium text-gray-900">New quiz available</p>
                  <p class="text-xs text-gray-600 mt-1">Web Development Module 3</p>
                </div>
                <div class="p-3 bg-green-50 rounded-lg border-l-4 border-green-600">
                  <p class="text-sm font-medium text-gray-900">Course completed!</p>
                  <p class="text-xs text-gray-600 mt-1">Certificate available for download</p>
                </div>
                <div class="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-600">
                  <p class="text-sm font-medium text-gray-900">Announcement</p>
                  <p class="text-xs text-gray-600 mt-1">New course materials posted</p>
                </div>
              </div>
            </div>

            <!-- Achievements -->
            <div class="bg-white rounded-xl shadow-sm p-6">
              <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                </svg>
                Your Achievements
              </h3>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">⭐</div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">Fast Learner</p>
                    <p class="text-xs text-gray-600">Completed 3 courses</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">🏅</div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">Consistent</p>
                    <p class="text-xs text-gray-600">7-day streak</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 opacity-50">
                  <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">🎓</div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">Scholar</p>
                    <p class="text-xs text-gray-600">Locked</p>
                  </div>
                </div>
              </div>
            </div>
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
export class StudentDashboardComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }
}
