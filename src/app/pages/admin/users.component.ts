import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { User } from "../../models";

@Component({
  selector: "app-admin-users",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Users Management</h1>
            <p class="text-gray-600 mt-2">
              Create, edit, and manage all users in the system
            </p>
          </div>
          <button
            (click)="showAddUserForm = !showAddUserForm"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + Add User
          </button>
        </div>

        <!-- Add/Edit User Form -->
        <div
          *ngIf="showAddUserForm"
          class="bg-white rounded-xl shadow-sm p-6 mb-8"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-6">
            {{ editingUser ? "Edit User" : "Add New User" }}
          </h2>
          <form (ngSubmit)="saveUser()" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >First Name</label
                >
                <input
                  type="text"
                  [(ngModel)]="formData.firstName"
                  name="firstName"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Last Name</label
                >
                <input
                  type="text"
                  [(ngModel)]="formData.lastName"
                  name="lastName"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Email</label
                >
                <input
                  type="email"
                  [(ngModel)]="formData.email"
                  name="email"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Role</label
                >
                <select
                  [(ngModel)]="formData.role"
                  name="role"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            <div class="flex gap-3 justify-end">
              <button
                type="button"
                (click)="cancelEdit()"
                class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {{ editingUser ? "Update User" : "Create User" }}
              </button>
            </div>
          </form>
        </div>

        <!-- Search and Filter -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div class="flex gap-4">
            <input
              type="text"
              [(ngModel)]="searchQuery"
              placeholder="Search users..."
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <select
              [(ngModel)]="filterRole"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">All Roles</option>
              <option value="student">Students</option>
              <option value="instructor">Instructors</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>

        <!-- Users Table -->
        <div class="bg-white rounded-xl shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Name
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Email
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Role
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Joined
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  *ngFor="let user of filteredUsers"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium"
                      >
                        {{ user.firstName.charAt(0) }}
                      </div>
                      <span class="font-medium text-gray-900"
                        >{{ user.firstName }} {{ user.lastName }}</span
                      >
                    </div>
                  </td>
                  <td class="px-6 py-4 text-gray-600">{{ user.email }}</td>
                  <td class="px-6 py-4">
                    <span
                      class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium"
                      [ngClass]="getRoleClass(user.role)"
                    >
                      {{ user.role | titlecase }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <span
                      class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium"
                      [ngClass]="
                        user.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      "
                    >
                      {{ user.isActive ? "Active" : "Inactive" }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {{ user.createdAt | date : "MMM dd, yyyy" }}
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex gap-2">
                      <button
                        (click)="editUser(user)"
                        class="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        (click)="toggleUserStatus(user)"
                        class="px-3 py-1 text-sm"
                        [ngClass]="
                          user.isActive
                            ? 'bg-red-100 text-red-700 hover:bg-red-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        "
                      >
                        {{ user.isActive ? "Deactivate" : "Activate" }}
                      </button>
                      <button
                        (click)="deleteUser(user.id)"
                        class="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div *ngIf="filteredUsers.length === 0" class="p-8 text-center">
            <p class="text-gray-600">No users found</p>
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
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchQuery = "";
  filterRole = "";
  showAddUserForm = false;
  editingUser: User | null = null;

  formData = {
    firstName: "",
    lastName: "",
    email: "",
    role: "student" as "student" | "instructor" | "admin",
  };

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users = [
      {
        id: "1",
        email: "admin@lms.com",
        firstName: "Admin",
        lastName: "User",
        role: "admin",
        isActive: true,
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date(),
      },
      {
        id: "2",
        email: "john@lms.com",
        firstName: "John",
        lastName: "Doe",
        role: "student",
        isActive: true,
        createdAt: new Date("2024-02-10"),
        updatedAt: new Date(),
      },
      {
        id: "3",
        email: "jane@lms.com",
        firstName: "Jane",
        lastName: "Smith",
        role: "student",
        isActive: true,
        createdAt: new Date("2024-02-15"),
        updatedAt: new Date(),
      },
      {
        id: "4",
        email: "instructor@lms.com",
        firstName: "Bob",
        lastName: "Johnson",
        role: "instructor",
        isActive: true,
        createdAt: new Date("2024-01-20"),
        updatedAt: new Date(),
      },
    ];
    this.filterUsers();
  }

  filterUsers(): void {
    this.filteredUsers = this.users.filter((user) => {
      const matchesSearch =
        user.firstName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        user.lastName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchesRole =
        !this.filterRole || user.role === this.filterRole;

      return matchesSearch && matchesRole;
    });
  }

  saveUser(): void {
    if (this.editingUser) {
      const index = this.users.findIndex((u) => u.id === this.editingUser?.id);
      if (index !== -1) {
        this.users[index] = {
          ...this.users[index],
          ...this.formData,
          updatedAt: new Date(),
        };
      }
    } else {
      const newUser: User = {
        id: Math.random().toString(),
        ...this.formData,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.users.push(newUser);
    }
    this.cancelEdit();
    this.filterUsers();
  }

  editUser(user: User): void {
    this.editingUser = user;
    this.formData = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role as any,
    };
    this.showAddUserForm = true;
  }

  cancelEdit(): void {
    this.editingUser = null;
    this.showAddUserForm = false;
    this.formData = {
      firstName: "",
      lastName: "",
      email: "",
      role: "student",
    };
  }

  toggleUserStatus(user: User): void {
    user.isActive = !user.isActive;
  }

  deleteUser(userId: string): void {
    if (confirm("Are you sure you want to delete this user?")) {
      this.users = this.users.filter((u) => u.id !== userId);
      this.filterUsers();
    }
  }

  getRoleClass(role: string): string {
    const classes: Record<string, string> = {
      admin: "bg-red-100 text-red-700",
      instructor: "bg-purple-100 text-purple-700",
      student: "bg-blue-100 text-blue-700",
    };
    return classes[role] || "bg-gray-100 text-gray-700";
  }
}
