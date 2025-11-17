import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-admin-notifications",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">Notifications</h1>
        <p class="text-gray-600 mt-2">Send announcements to students</p>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <!-- Send Notification Form -->
          <div class="lg:col-span-2">
            <div class="bg-white rounded-xl shadow-sm p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-6">
                Send Announcement
              </h2>
              <form class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Notification Type
                  </label>
                  <select
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="">Select Type</option>
                    <option value="all">All Users</option>
                    <option value="course">Course Specific</option>
                    <option value="role">Role Based</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    placeholder="Announcement title"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Write your announcement..."
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  ></textarea>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Schedule
                  </label>
                  <select
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="now">Send Now</option>
                    <option value="scheduled">Schedule</option>
                  </select>
                </div>

                <button
                  type="submit"
                  class="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Send Announcement
                </button>
              </form>
            </div>
          </div>

          <!-- Notification Stats -->
          <div class="space-y-4">
            <div class="bg-white rounded-xl shadow-sm p-6">
              <p class="text-gray-600 text-sm font-medium">Total Sent</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">42</p>
            </div>
            <div class="bg-white rounded-xl shadow-sm p-6">
              <p class="text-gray-600 text-sm font-medium">This Week</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">8</p>
            </div>
            <div class="bg-white rounded-xl shadow-sm p-6">
              <p class="text-gray-600 text-sm font-medium">Open Rate</p>
              <p class="text-3xl font-bold text-gray-900 mt-2">73%</p>
            </div>
          </div>
        </div>

        <!-- Recent Announcements -->
        <div class="bg-white rounded-xl shadow-sm p-6 mt-8">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Recent Announcements</h2>
          <div class="space-y-4">
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-start justify-between mb-2">
                <h3 class="font-medium text-gray-900">System Maintenance</h3>
                <span class="text-xs text-gray-500">2h ago</span>
              </div>
              <p class="text-sm text-gray-600 mb-3">
                The platform will be under maintenance today at 2 PM
              </p>
              <span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                All Users
              </span>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-start justify-between mb-2">
                <h3 class="font-medium text-gray-900">
                  New Course Available
                </h3>
                <span class="text-xs text-gray-500">5h ago</span>
              </div>
              <p class="text-sm text-gray-600 mb-3">
                Check out our new React advanced course
              </p>
              <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                Course: React Advanced
              </span>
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
export class AdminNotificationsComponent {}
