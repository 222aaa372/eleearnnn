import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-admin-enrollments",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">Enrollments Management</h1>
        <p class="text-gray-600 mt-2">Manage student course enrollments</p>

        <div class="bg-white rounded-xl shadow-sm p-6 mt-8">
          <div class="flex gap-4 mb-6">
            <input
              type="text"
              placeholder="Search enrollments..."
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <select
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="expired">Expired</option>
            </select>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Student
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Course
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Progress
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Enrolled Date
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr class="hover:bg-gray-50">
                  <td class="px-6 py-4">
                    <span class="font-medium text-gray-900">John Doe</span>
                  </td>
                  <td class="px-6 py-4 text-gray-600">Web Development</td>
                  <td class="px-6 py-4">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div
                        class="bg-blue-600 h-2 rounded-full"
                        style="width: 65%"
                      ></div>
                    </div>
                    <span class="text-sm text-gray-600">65%</span>
                  </td>
                  <td class="px-6 py-4">
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                      Active
                    </span>
                  </td>
                  <td class="px-6 py-4 text-gray-600">Jan 15, 2024</td>
                  <td class="px-6 py-4">
                    <button
                      class="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                    >
                      Unenroll
                    </button>
                  </td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-6 py-4">
                    <span class="font-medium text-gray-900">Jane Smith</span>
                  </td>
                  <td class="px-6 py-4 text-gray-600">Digital Marketing</td>
                  <td class="px-6 py-4">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div
                        class="bg-green-600 h-2 rounded-full"
                        style="width: 100%"
                      ></div>
                    </div>
                    <span class="text-sm text-gray-600">100%</span>
                  </td>
                  <td class="px-6 py-4">
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                      Completed
                    </span>
                  </td>
                  <td class="px-6 py-4 text-gray-600">Dec 20, 2023</td>
                  <td class="px-6 py-4">
                    <button
                      class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                    >
                      View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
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
export class AdminEnrollmentsComponent implements OnInit {
  ngOnInit(): void {}
}
