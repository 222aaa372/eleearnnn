import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-admin-settings",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">Platform Settings</h1>
        <p class="text-gray-600 mt-2">Configure system preferences</p>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <!-- Settings Tabs -->
          <div class="space-y-2">
            <button class="w-full text-left px-4 py-3 bg-blue-600 text-white rounded-lg font-medium">
              General
            </button>
            <button class="w-full text-left px-4 py-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              Appearance
            </button>
            <button class="w-full text-left px-4 py-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              Email
            </button>
            <button class="w-full text-left px-4 py-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              Security
            </button>
            <button class="w-full text-left px-4 py-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              API Keys
            </button>
          </div>

          <!-- Settings Content -->
          <div class="lg:col-span-2">
            <div class="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <!-- Platform Name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Platform Name
                </label>
                <input
                  type="text"
                  value="My LMS Platform"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <!-- Logo -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Platform Logo
                </label>
                <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input type="file" accept="image/*" class="hidden" />
                  <p class="text-gray-600 font-medium">Drop logo here or click</p>
                  <p class="text-sm text-gray-500">PNG, JPG (max 5MB)</p>
                </div>
              </div>

              <!-- Primary Color -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Primary Color
                </label>
                <div class="flex gap-2">
                  <input
                    type="color"
                    value="#3b82f6"
                    class="w-16 h-10 rounded-lg cursor-pointer"
                  />
                  <input
                    type="text"
                    value="#3b82f6"
                    class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <!-- Secondary Color -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Secondary Color
                </label>
                <div class="flex gap-2">
                  <input
                    type="color"
                    value="#64748b"
                    class="w-16 h-10 rounded-lg cursor-pointer"
                  />
                  <input
                    type="text"
                    value="#64748b"
                    class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <!-- Home Page Hero Text -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Hero Section Title
                </label>
                <input
                  type="text"
                  value="Transform Learning With Modern Education"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Hero Section Description
                </label>
                <textarea
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
Empower educators and engage learners with our comprehensive Learning Management System.</textarea
                >
              </div>

              <!-- Settings Toggles -->
              <div class="space-y-3 pt-4 border-t">
                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Allow student registration</span
                  >
                </label>
                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Require email verification</span
                  >
                </label>
                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Enable dark mode</span
                  >
                </label>
              </div>

              <!-- Save Button -->
              <div class="flex justify-end gap-3 pt-6 border-t">
                <button class="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Cancel
                </button>
                <button class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Save Settings
                </button>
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
export class AdminSettingsComponent {}
