import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-admin-certificates",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">
              Certificates Management
            </h1>
            <p class="text-gray-600 mt-2">
              Manage certificate templates and issuance
            </p>
          </div>
          <button
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + New Template
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Templates Section -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-6">
              Certificate Templates
            </h2>
            <div class="space-y-4">
              <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <svg
                  class="w-12 h-12 mx-auto text-gray-400 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 4v16m8-8H4"
                  ></path>
                </svg>
                <p class="text-gray-600 font-medium">Upload Template</p>
                <p class="text-sm text-gray-500">PNG, JPG, PDF</p>
              </div>

              <div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div class="flex items-start justify-between mb-3">
                  <h3 class="font-bold text-gray-900">Professional Template</h3>
                  <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    Active
                  </span>
                </div>
                <p class="text-sm text-gray-600 mb-4">
                  Professional certificate design with course name and date
                </p>
                <div class="flex gap-2">
                  <button
                    class="flex-1 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    Edit
                  </button>
                  <button
                    class="flex-1 px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Issued Certificates Section -->
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-6">
              Recently Issued (Sample)
            </h2>
            <div class="space-y-3">
              <div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <p class="font-medium text-gray-900">John Doe</p>
                <p class="text-sm text-gray-600">Web Development Course</p>
                <p class="text-xs text-gray-500">Issued: Jan 20, 2024</p>
              </div>
              <div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <p class="font-medium text-gray-900">Jane Smith</p>
                <p class="text-sm text-gray-600">Digital Marketing Basics</p>
                <p class="text-xs text-gray-500">Issued: Jan 15, 2024</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Dynamic Fields Configuration -->
        <div class="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h2 class="text-xl font-bold text-gray-900 mb-6">
            Template Configuration
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Template Name
              </label>
              <input
                type="text"
                placeholder="e.g., Professional Certificate"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Background Image
              </label>
              <input
                type="file"
                accept="image/*"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          <div class="mt-6">
            <p class="text-sm font-medium text-gray-700 mb-3">
              Dynamic Fields
            </p>
            <div class="space-y-2">
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked
                  class="w-4 h-4 border border-gray-300 rounded"
                />
                <span class="text-sm text-gray-600">Student Name</span>
              </label>
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked
                  class="w-4 h-4 border border-gray-300 rounded"
                />
                <span class="text-sm text-gray-600">Course Title</span>
              </label>
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked
                  class="w-4 h-4 border border-gray-300 rounded"
                />
                <span class="text-sm text-gray-600">Completion Date</span>
              </label>
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  class="w-4 h-4 border border-gray-300 rounded"
                />
                <span class="text-sm text-gray-600">Score</span>
              </label>
            </div>
          </div>
          <button class="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Save Template
          </button>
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
export class AdminCertificatesComponent {}
