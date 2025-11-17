import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-admin-analytics",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
        <p class="text-gray-600 mt-2">Platform insights and metrics</p>

        <!-- Key Metrics -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <p class="text-gray-600 text-sm font-medium">Total Revenue</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">$12,450</p>
            <p class="text-xs text-green-600 mt-2">↑ 15% from last month</p>
          </div>
          <div class="bg-white rounded-xl shadow-sm p-6">
            <p class="text-gray-600 text-sm font-medium">Active Users</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">2,340</p>
            <p class="text-xs text-green-600 mt-2">↑ 23% from last month</p>
          </div>
          <div class="bg-white rounded-xl shadow-sm p-6">
            <p class="text-gray-600 text-sm font-medium">Course Completion</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">78%</p>
            <p class="text-xs text-green-600 mt-2">↑ 5% from last month</p>
          </div>
          <div class="bg-white rounded-xl shadow-sm p-6">
            <p class="text-gray-600 text-sm font-medium">Avg Rating</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">4.7</p>
            <p class="text-xs text-gray-500 mt-2">Based on 234 reviews</p>
          </div>
        </div>

        <!-- Charts Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <!-- Signups Chart -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-4">User Signups</h2>
            <div class="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
              <p class="text-gray-600">Chart visualization (Signups over time)</p>
            </div>
          </div>

          <!-- Course Enrollment Chart -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-4">
              Course Enrollments
            </h2>
            <div class="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center">
              <p class="text-gray-600">Chart visualization (Enrollments over time)</p>
            </div>
          </div>

          <!-- Engagement Chart -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-4">
              User Engagement
            </h2>
            <div class="h-64 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg flex items-center justify-center">
              <p class="text-gray-600">Chart visualization (Engagement metrics)</p>
            </div>
          </div>

          <!-- Top Courses -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-4">Top Courses</h2>
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium text-gray-700">Web Development</span>
                <span class="text-sm font-bold text-gray-900">234 students</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full"
                  style="width: 100%"
                ></div>
              </div>

              <div class="flex items-center justify-between pt-4">
                <span class="text-sm font-medium text-gray-700">React Basics</span>
                <span class="text-sm font-bold text-gray-900">189 students</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full"
                  style="width: 81%"
                ></div>
              </div>

              <div class="flex items-center justify-between pt-4">
                <span class="text-sm font-medium text-gray-700"
                  >Digital Marketing</span
                >
                <span class="text-sm font-bold text-gray-900">156 students</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full"
                  style="width: 67%"
                ></div>
              </div>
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
export class AdminAnalyticsComponent {}
