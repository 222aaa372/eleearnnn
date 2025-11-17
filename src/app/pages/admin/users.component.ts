import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { UsersService } from "../../services/users.service";
import { User } from "../../models";
import { UserFormModalComponent } from "../../components/user-form-modal.component";

@Component({
  selector: "app-admin-users",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, UserFormModalComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">Users Management</h1>
              <p class="text-gray-600 mt-2">Manage all users and their roles</p>
            </div>
            <button
              (click)="openAddUserDialog()"
              class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New User
            </button>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            <div class="bg-blue-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Users</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalUsers }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Active</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.activeUsers }}
              </p>
            </div>
            <div class="bg-red-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Inactive</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.inactiveUsers }}
              </p>
            </div>
            <div class="bg-purple-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Instructors</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.instructorCount }}
              </p>
            </div>
            <div class="bg-orange-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Students</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.studentCount }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Filters -->
        <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- Search -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearchChange($event)"
                placeholder="Name or email..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Role Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Role
              </label>
              <select
                [(ngModel)]="selectedRole"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Roles</option>
                <option value="admin">Admin</option>
                <option value="instructor">Instructor</option>
                <option value="student">Student</option>
              </select>
            </div>

            <!-- Status Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                [(ngModel)]="selectedStatus"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <button
            (click)="clearFilters()"
            class="mt-4 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
          >
            Clear Filters
          </button>
        </div>

        <!-- Users Table -->
        <div class="bg-white rounded-lg shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    User
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Email
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Role
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Status
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Last Login
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Last Logout
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  *ngFor="let user of filteredUsers"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <!-- Name -->
                  <td class="px-6 py-4 text-sm font-medium text-gray-900">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                      >
                        {{
                          (
                            user.firstName.charAt(0) + user.lastName.charAt(0)
                          ).toUpperCase()
                        }}
                      </div>
                      <div>
                        <p class="font-medium text-gray-900">
                          {{ user.firstName }} {{ user.lastName }}
                        </p>
                      </div>
                    </div>
                  </td>

                  <!-- Email -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ user.email }}
                  </td>

                  <!-- Role -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-purple-100 text-purple-700': user.role === 'admin',
                        'bg-blue-100 text-blue-700': user.role === 'instructor',
                        'bg-green-100 text-green-700': user.role === 'student',
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize"
                    >
                      {{ user.role }}
                    </span>
                  </td>

                  <!-- Status -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': user.isActive,
                        'bg-gray-100 text-gray-700': !user.isActive,
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {{ user.isActive ? "Active" : "Inactive" }}
                    </span>
                  </td>

                  <!-- Last Login -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    <span *ngIf="user.lastLogin; else noLogin">
                      {{ user.lastLogin | date: "short" }}
                    </span>
                    <ng-template #noLogin>
                      <span class="text-gray-400 italic">Never</span>
                    </ng-template>
                  </td>

                  <!-- Last Logout -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    <span *ngIf="user.lastLogout; else noLogout">
                      {{ user.lastLogout | date: "short" }}
                    </span>
                    <ng-template #noLogout>
                      <span class="text-gray-400 italic">Never</span>
                    </ng-template>
                  </td>

                  <!-- Actions -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-2">
                      <button
                        (click)="editUser(user)"
                        class="px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-xs"
                        title="Edit user details"
                      >
                        ✎ Edit
                      </button>
                      <button
                        (click)="toggleUserStatus(user)"
                        [ngClass]="{
                          'bg-green-100 text-green-700 hover:bg-green-200':
                            !user.isActive,
                          'bg-orange-100 text-orange-700 hover:bg-orange-200':
                            user.isActive,
                        }"
                        class="px-3 py-1.5 rounded font-medium transition-colors text-xs"
                        [title]="
                          user.isActive ? 'Deactivate user' : 'Activate user'
                        "
                      >
                        {{ user.isActive ? "🔒 Deactivate" : "🔓 Activate" }}
                      </button>
                      <button
                        (click)="deleteUser(user.id)"
                        class="px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-xs"
                        title="Delete user permanently"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Empty State -->
          <div
            *ngIf="filteredUsers.length === 0"
            class="px-6 py-12 text-center"
          >
            <svg
              class="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-2a6 6 0 0112 0v2zm0 0h6v-2a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              ></path>
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              No users found
            </h3>
            <p class="mt-2 text-gray-600">Try adjusting your filters</p>
          </div>
        </div>
      </div>
    </div>

    <!-- User Form Modal -->
    <app-user-form-modal
      [isOpen]="showFormModal"
      [editingUser]="selectedUserForEdit"
      (close)="closeFormModal()"
      (submit)="handleFormSubmit($event)"
    ></app-user-form-modal>

    <!-- Success Toast -->
    <div
      *ngIf="showSuccessToast"
      class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-40 animate-fade-in"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 13l4 4L19 7"
        ></path>
      </svg>
      <span>{{ successMessage }}</span>
    </div>

    <!-- Error Toast -->
    <div
      *ngIf="showErrorToast"
      class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-40 animate-fade-in"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        ></path>
      </svg>
      <span>{{ errorMessage }}</span>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(1rem);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .animate-fade-in {
        animation: fadeIn 0.3s ease-out;
      }
    `,
  ],
})
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  stats = {
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    studentCount: 0,
    instructorCount: 0,
    adminCount: 0,
  };

  searchQuery: string = "";
  selectedRole: string = "";
  selectedStatus: string = "";

  // Form Modal
  showFormModal = false;
  selectedUserForEdit: User | null = null;

  // Toasts
  showSuccessToast = false;
  showErrorToast = false;
  successMessage = "";
  errorMessage = "";

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadStats();
  }

  loadUsers(): void {
    this.usersService.getUsers().subscribe((users) => {
      this.users = users;
      this.applyFilters();
    });
  }

  loadStats(): void {
    this.usersService.getStats().subscribe((stats) => {
      this.stats = stats;
    });
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.applyFilters();
  }

  applyFilters(): void {
    let results = [...this.users];

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(
        (user) =>
          user.firstName.toLowerCase().includes(query) ||
          user.lastName.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query),
      );
    }

    if (this.selectedRole) {
      results = results.filter((user) => user.role === this.selectedRole);
    }

    if (this.selectedStatus) {
      const isActive = this.selectedStatus === "active";
      results = results.filter((user) => user.isActive === isActive);
    }

    this.filteredUsers = results;
  }

  clearFilters(): void {
    this.searchQuery = "";
    this.selectedRole = "";
    this.selectedStatus = "";
    this.applyFilters();
  }

  openAddUserDialog(): void {
    this.selectedUserForEdit = null;
    this.showFormModal = true;
  }

  editUser(user: User): void {
    this.selectedUserForEdit = user;
    this.showFormModal = true;
  }

  closeFormModal(): void {
    this.showFormModal = false;
    this.selectedUserForEdit = null;
  }

  handleFormSubmit(formData: Partial<User>): void {
    if (this.selectedUserForEdit) {
      this.usersService
        .updateUser(this.selectedUserForEdit.id, formData)
        .subscribe({
          next: (updatedUser) => {
            this.showToast(
              `User ${updatedUser?.firstName} ${updatedUser?.lastName} updated successfully!`,
              "success",
            );
            this.loadUsers();
            this.loadStats();
          },
          error: () => {
            this.showToast("Failed to update user. Please try again.", "error");
          },
        });
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        email: formData.email || "",
        firstName: formData.firstName || "",
        lastName: formData.lastName || "",
        role: formData.role || "student",
        isActive: formData.isActive ?? true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.users.push(newUser);
      this.showToast(
        `User ${formData.firstName} ${formData.lastName} added successfully!`,
        "success",
      );
      this.loadUsers();
      this.loadStats();
    }
  }

  toggleUserStatus(user: User): void {
    this.usersService.toggleUserStatus(user.id).subscribe(() => {
      user.isActive = !user.isActive;
      this.showToast(
        `User ${user.isActive ? "activated" : "deactivated"} successfully!`,
        "success",
      );
      this.loadStats();
    });
  }

  deleteUser(userId: string): void {
    const user = this.users.find((u) => u.id === userId);
    if (
      confirm(
        `Are you sure you want to delete ${user?.firstName} ${user?.lastName}? This action cannot be undone.`,
      )
    ) {
      this.usersService.deleteUser(userId).subscribe({
        next: () => {
          this.showToast(
            `User ${user?.firstName} ${user?.lastName} deleted successfully!`,
            "success",
          );
          this.loadUsers();
          this.loadStats();
        },
        error: () => {
          this.showToast("Failed to delete user. Please try again.", "error");
        },
      });
    }
  }

  private showToast(message: string, type: "success" | "error"): void {
    if (type === "success") {
      this.successMessage = message;
      this.showSuccessToast = true;
      setTimeout(() => {
        this.showSuccessToast = false;
      }, 3000);
    } else {
      this.errorMessage = message;
      this.showErrorToast = true;
      setTimeout(() => {
        this.showErrorToast = false;
      }, 3000);
    }
  }
}
