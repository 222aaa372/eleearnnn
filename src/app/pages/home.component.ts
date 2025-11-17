import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <!-- Hero Section -->
      <section
        class="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20 sm:py-32 overflow-hidden"
      >
        <div class="absolute inset-0 opacity-10">
          <div
            class="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"
          ></div>
          <div
            class="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"
          ></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <!-- Left Content -->
            <div>
              <h1 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Transform Learning With Modern Education
              </h1>
              <p class="text-xl text-blue-100 mb-8 leading-relaxed">
                Empower educators and engage learners with our comprehensive
                Learning Management System. Create, deliver, and track courses
                with ease.
              </p>

              <div class="flex flex-col sm:flex-row gap-4">
                <a
                  routerLink="/signup"
                  class="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
                >
                  Start Learning Free
                  <svg
                    class="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    ></path>
                  </svg>
                </a>
                <a
                  routerLink="/login"
                  class="inline-flex items-center justify-center px-8 py-4 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition-all border-2 border-white"
                >
                  Sign In
                </a>
              </div>

              <div class="flex items-center gap-8 mt-12 text-blue-100">
                <div>
                  <p class="text-2xl font-bold text-white">10k+</p>
                  <p class="text-sm">Active Learners</p>
                </div>
                <div>
                  <p class="text-2xl font-bold text-white">500+</p>
                  <p class="text-sm">Courses</p>
                </div>
                <div>
                  <p class="text-2xl font-bold text-white">95%</p>
                  <p class="text-sm">Satisfaction</p>
                </div>
              </div>
            </div>

            <!-- Right Illustration -->
            <div class="hidden md:block">
              <div class="relative">
                <div
                  class="absolute inset-0 bg-gradient-to-b from-blue-400 to-transparent rounded-2xl blur-2xl opacity-30"
                ></div>
                <div
                  class="relative bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform"
                >
                  <div class="space-y-4">
                    <div
                      class="bg-blue-300 bg-opacity-20 rounded-lg p-4 backdrop-blur"
                    >
                      <div class="h-3 bg-blue-200 rounded w-3/4 mb-2"></div>
                      <div class="h-3 bg-blue-200 rounded w-1/2"></div>
                    </div>
                    <div
                      class="bg-blue-300 bg-opacity-20 rounded-lg p-4 backdrop-blur"
                    >
                      <div class="h-3 bg-blue-200 rounded w-4/5 mb-2"></div>
                      <div class="h-3 bg-blue-200 rounded w-2/3"></div>
                    </div>
                    <div
                      class="bg-blue-300 bg-opacity-20 rounded-lg p-4 backdrop-blur"
                    >
                      <div class="h-3 bg-blue-200 rounded w-3/5 mb-2"></div>
                      <div class="h-3 bg-blue-200 rounded w-1/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p class="text-xl text-gray-600">
              Everything you need to create and manage engaging courses
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Feature 1 -->
            <div
              class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div
                class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mb-4"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Course Management
              </h3>
              <p class="text-gray-600">
                Create, organize, and publish courses with modules, lessons, and
                multimedia content effortlessly.
              </p>
            </div>

            <!-- Feature 2 -->
            <div
              class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div
                class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white mb-4"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Progress Tracking
              </h3>
              <p class="text-gray-600">
                Monitor student progress, completion rates, and engagement with
                detailed analytics and reports.
              </p>
            </div>

            <!-- Feature 3 -->
            <div
              class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div
                class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white mb-4"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Quiz & Assessments
              </h3>
              <p class="text-gray-600">
                Create interactive quizzes with multiple question types,
                auto-grading, and instant feedback.
              </p>
            </div>

            <!-- Feature 4 -->
            <div
              class="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div
                class="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center text-white mb-4"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m7 4a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">Certificates</h3>
              <p class="text-gray-600">
                Issue professional certificates upon course completion with
                customizable templates.
              </p>
            </div>

            <!-- Feature 5 -->
            <div
              class="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div
                class="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center text-white mb-4"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Notifications
              </h3>
              <p class="text-gray-600">
                Keep students engaged with timely announcements and
                course-specific notifications.
              </p>
            </div>

            <!-- Feature 6 -->
            <div
              class="bg-gradient-to-br from-teal-50 to-green-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div
                class="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center text-white mb-4"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Role-Based Access
              </h3>
              <p class="text-gray-600">
                Manage permissions for admins and students with fine-grained
                role-based access control.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section
        class="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
      >
        <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p class="text-xl text-blue-100 mb-8">
            Join thousands of educators and learners using our platform.
          </p>
          <a
            routerLink="/signup"
            class="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Create Free Account
            <svg
              class="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              ></path>
            </svg>
          </a>
        </div>
      </section>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class HomeComponent {}
