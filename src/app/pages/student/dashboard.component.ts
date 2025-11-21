import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { CoursesService } from "../../services/courses.service";
import { EnrollmentService } from "../../services/enrollment.service";
import { Enrollment, Course } from "../../models";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
          Welcome back, {{ currentUserFirstName }}! 👋
        </h1>
        <p class="text-gray-600 mt-2">Continue your learning journey</p>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-600"
          >
            <p class="text-gray-600 text-sm font-medium">Enrolled Courses</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalEnrolled }}</p>
          </div>

          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-600"
          >
            <p class="text-gray-600 text-sm font-medium">Completed</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.completed }}</p>
          </div>

          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-600"
          >
            <p class="text-gray-600 text-sm font-medium">In Progress</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.inProgress }}</p>
          </div>

          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-orange-600"
          >
            <p class="text-gray-600 text-sm font-medium">Overall Progress</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalProgress }}%</p>
          </div>
        </div>

        <div class="mt-12">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Continue Learning
          </h2>
          <div class="space-y-4">
            <div
              class="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 bg-white"
            >
              <div
                class="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg"
              ></div>
              <div class="flex-1">
                <h3 class="font-bold text-gray-900">
                  Advanced Web Development
                </h3>
                <p class="text-sm text-gray-600 mt-1">
                  Module 3 of 8 • 45% complete
                </p>
                <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    class="bg-blue-600 h-2 rounded-full"
                    style="width: 45%"
                  ></div>
                </div>
              </div>
              <button
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Continue
              </button>
            </div>

            <div
              class="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 bg-white"
            >
              <div
                class="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-lg"
              ></div>
              <div class="flex-1">
                <h3 class="font-bold text-gray-900">
                  Digital Marketing Fundamentals
                </h3>
                <p class="text-sm text-gray-600 mt-1">
                  Module 2 of 6 • 30% complete
                </p>
                <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    class="bg-green-600 h-2 rounded-full"
                    style="width: 30%"
                  ></div>
                </div>
              </div>
              <button
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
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
export class StudentDashboardComponent {}
