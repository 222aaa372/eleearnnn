import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { AuthService } from "../../services/auth.service";
import { User } from "../../models";

@Component({
  selector: "app-student-profile",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">Profile Settings</h1>
        <p class="text-gray-600 mt-2">Manage your profile information</p>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <!-- Tabs -->
          <div class="space-y-2">
            <button
              (click)="activeTab = 'profile'"
              [class.bg-blue-600]="activeTab === 'profile'"
              [class.text-white]="activeTab === 'profile'"
              [class.bg-white]="activeTab !== 'profile'"
              class="w-full text-left px-4 py-3 rounded-lg transition-colors font-medium"
            >
              Profile
            </button>
            <button
              (click)="activeTab = 'password'"
              [class.bg-blue-600]="activeTab === 'password'"
              [class.text-white]="activeTab === 'password'"
              [class.bg-white]="activeTab !== 'password'"
              class="w-full text-left px-4 py-3 rounded-lg transition-colors font-medium"
            >
              Change Password
            </button>
            <button
              (click)="activeTab = 'preferences'"
              [class.bg-blue-600]="activeTab === 'preferences'"
              [class.text-white]="activeTab === 'preferences'"
              [class.bg-white]="activeTab !== 'preferences'"
              class="w-full text-left px-4 py-3 rounded-lg transition-colors font-medium"
            >
              Preferences
            </button>
          </div>

          <!-- Content -->
          <div class="lg:col-span-2">
            <!-- Profile Tab -->
            <div
              *ngIf="activeTab === 'profile'"
              class="bg-white rounded-xl shadow-sm p-6 space-y-6"
            >
              <h2 class="text-xl font-bold text-gray-900">Profile Information</h2>

              <div class="text-center mb-6">
                <div
                  class="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4"
                >
                  {{ currentUser?.firstName?.[0] ?? 'U' }}
                </div>
                <label class="text-sm text-blue-600 hover:text-blue-700 cursor-pointer font-medium">
                  Upload Photo
                </label>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    [(ngModel)]="formData.firstName"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    [(ngModel)]="formData.lastName"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  [(ngModel)]="formData.email"
                  disabled
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  [(ngModel)]="formData.bio"
                  rows="4"
                  placeholder="Tell us about yourself..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                ></textarea>
              </div>

              <div class="flex justify-end gap-3 pt-6 border-t">
                <button
                  class="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Save Changes
                </button>
              </div>
            </div>

            <!-- Change Password Tab -->
            <div
              *ngIf="activeTab === 'password'"
              class="bg-white rounded-xl shadow-sm p-6 space-y-6"
            >
              <h2 class="text-xl font-bold text-gray-900">Change Password</h2>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <p class="text-xs text-gray-500 mt-1">
                  Minimum 8 characters with uppercase, lowercase, and numbers
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div class="flex justify-end gap-3 pt-6 border-t">
                <button
                  class="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Update Password
                </button>
              </div>
            </div>

            <!-- Preferences Tab -->
            <div
              *ngIf="activeTab === 'preferences'"
              class="bg-white rounded-xl shadow-sm p-6 space-y-6"
            >
              <h2 class="text-xl font-bold text-gray-900">Preferences</h2>

              <div class="space-y-3">
                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Email notifications for course updates</span
                  >
                </label>

                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Receive announcements and new course notifications</span
                  >
                </label>

                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Subscribe to weekly newsletter</span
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

              <div class="flex justify-end gap-3 pt-6 border-t">
                <button
                  class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Save Preferences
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
export class StudentProfileComponent implements OnInit {
  activeTab = "profile";
  currentUser: User | null = null;

  formData = {
    firstName: "",
    lastName: "",
    email: "",
    bio: "",
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser) {
      this.formData = {
        firstName: this.currentUser.firstName,
        lastName: this.currentUser.lastName,
        email: this.currentUser.email,
        bio: this.currentUser.bio || "",
      };
    }
  }
}
