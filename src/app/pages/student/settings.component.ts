import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-student-settings",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">Learning Settings</h1>
        <p class="text-gray-600 mt-2">Customize your learning experience</p>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <!-- Tabs -->
          <div class="space-y-2">
            <button
              (click)="activeTab = 'learning'"
              [class.bg-blue-600]="activeTab === 'learning'"
              [class.text-white]="activeTab === 'learning'"
              [class.bg-white]="activeTab !== 'learning'"
              class="w-full text-left px-4 py-3 rounded-lg transition-colors font-medium"
            >
              Learning
            </button>
            <button
              (click)="activeTab = 'notifications'"
              [class.bg-blue-600]="activeTab === 'notifications'"
              [class.text-white]="activeTab === 'notifications'"
              [class.bg-white]="activeTab !== 'notifications'"
              class="w-full text-left px-4 py-3 rounded-lg transition-colors font-medium"
            >
              Notifications
            </button>
            <button
              (click)="activeTab = 'privacy'"
              [class.bg-blue-600]="activeTab === 'privacy'"
              [class.text-white]="activeTab === 'privacy'"
              [class.bg-white]="activeTab !== 'privacy'"
              class="w-full text-left px-4 py-3 rounded-lg transition-colors font-medium"
            >
              Privacy & Safety
            </button>
          </div>

          <!-- Content -->
          <div class="lg:col-span-2">
            <!-- Learning Settings -->
            <div
              *ngIf="activeTab === 'learning'"
              class="bg-white rounded-xl shadow-sm p-6 space-y-6"
            >
              <h2 class="text-xl font-bold text-gray-900">Learning Preferences</h2>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Playback Speed
                </label>
                <select
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="0.5">0.5x</option>
                  <option value="0.75">0.75x</option>
                  <option value="1" selected>1x (Normal)</option>
                  <option value="1.25">1.25x</option>
                  <option value="1.5">1.5x</option>
                  <option value="2">2x</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Video Quality
                </label>
                <select
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="auto">Auto</option>
                  <option value="720">720p</option>
                  <option value="1080" selected>1080p</option>
                  <option value="4k">4K</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Subtitle Preference
                </label>
                <select
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="off">Off</option>
                  <option value="english" selected>English</option>
                  <option value="spanish">Spanish</option>
                  <option value="french">French</option>
                </select>
              </div>

              <div class="space-y-3 pt-4 border-t">
                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Auto-play next video</span
                  >
                </label>

                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Show recommended courses</span
                  >
                </label>

                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Save progress offline</span
                  >
                </label>
              </div>

              <div class="flex justify-end gap-3 pt-6 border-t">
                <button
                  class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Save Settings
                </button>
              </div>
            </div>

            <!-- Notifications -->
            <div
              *ngIf="activeTab === 'notifications'"
              class="bg-white rounded-xl shadow-sm p-6 space-y-6"
            >
              <h2 class="text-xl font-bold text-gray-900">Notification Settings</h2>

              <div class="space-y-4">
                <div class="border border-gray-200 rounded-lg p-4">
                  <h3 class="font-medium text-gray-900 mb-3">Email Notifications</h3>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Course announcements</span
                      >
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Quiz reminders</span
                      >
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Completion milestones</span
                      >
                    </label>
                  </div>
                </div>

                <div class="border border-gray-200 rounded-lg p-4">
                  <h3 class="font-medium text-gray-900 mb-3">In-App Notifications</h3>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Course updates</span
                      >
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Discussion replies</span
                      >
                    </label>
                  </div>
                </div>
              </div>

              <div class="flex justify-end gap-3 pt-6 border-t">
                <button
                  class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Save Notification Settings
                </button>
              </div>
            </div>

            <!-- Privacy & Safety -->
            <div
              *ngIf="activeTab === 'privacy'"
              class="bg-white rounded-xl shadow-sm p-6 space-y-6"
            >
              <h2 class="text-xl font-bold text-gray-900">Privacy & Safety</h2>

              <div class="space-y-4">
                <div class="border border-gray-200 rounded-lg p-4">
                  <h3 class="font-medium text-gray-900 mb-3">Profile Visibility</h3>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="visibility"
                        checked
                        class="w-4 h-4"
                      />
                      <span class="text-sm text-gray-700">Public</span>
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="visibility"
                        class="w-4 h-4"
                      />
                      <span class="text-sm text-gray-700">Private</span>
                    </label>
                  </div>
                </div>

                <div class="border border-gray-200 rounded-lg p-4">
                  <h3 class="font-medium text-gray-900 mb-3">Data & Privacy</h3>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Allow cookies for analytics</span
                      >
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked
                        class="w-4 h-4 border border-gray-300 rounded"
                      />
                      <span class="text-sm text-gray-700"
                        >Require password for sensitive actions</span
                      >
                    </label>
                  </div>
                </div>
              </div>

              <div class="border-t pt-6">
                <h3 class="font-medium text-gray-900 mb-4">Danger Zone</h3>
                <button
                  class="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
                >
                  Download My Data
                </button>
                <button
                  class="ml-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Delete Account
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
export class StudentSettingsComponent {
  activeTab = "learning";
}
