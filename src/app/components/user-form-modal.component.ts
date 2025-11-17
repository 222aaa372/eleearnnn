import { Component, Input, Output, EventEmitter, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, NgForm } from "@angular/forms";
import { User } from "../models";

@Component({
  selector: "app-user-form-modal",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div
          class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
        >
          <h2 class="text-xl font-bold text-gray-900">
            {{ isEditMode ? "Edit User" : "Add New User" }}
          </h2>
          <button
            (click)="closeModal()"
            class="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <svg
              class="w-6 h-6"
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
          </button>
        </div>

        <!-- Form -->
        <form (ngSubmit)="onSubmit(userForm)" #userForm="ngForm" class="p-6">
          <div class="space-y-4">
            <!-- First Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                [(ngModel)]="formData.firstName"
                required
                placeholder="John"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Last Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                [(ngModel)]="formData.lastName"
                required
                placeholder="Doe"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                name="email"
                [(ngModel)]="formData.email"
                required
                placeholder="john@example.com"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Role -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Role *
              </label>
              <select
                name="role"
                [(ngModel)]="formData.role"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="student">Student</option>
                <option value="instructor">Instructor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <!-- Status -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="isActive"
                [(ngModel)]="formData.isActive"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option [ngValue]="true">Active</option>
                <option [ngValue]="false">Inactive</option>
              </select>
            </div>

            <!-- Error Message -->
            <div
              *ngIf="errorMessage"
              class="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm"
            >
              {{ errorMessage }}
            </div>
          </div>

          <!-- Footer -->
          <div class="flex gap-3 mt-6">
            <button
              type="button"
              (click)="closeModal()"
              class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              [disabled]="!userForm.valid || isLoading"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span *ngIf="!isLoading">
                {{ isEditMode ? "Update User" : "Add User" }}
              </span>
              <span *ngIf="isLoading">Saving...</span>
            </button>
          </div>
        </form>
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
export class UserFormModalComponent implements OnInit {
  @Input() isOpen = false;
  @Input() editingUser: User | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<Partial<User>>();

  isEditMode = false;
  isLoading = false;
  errorMessage = "";

  formData = {
    firstName: "",
    lastName: "",
    email: "",
    role: "student" as "student" | "instructor" | "admin",
    isActive: true,
  };

  ngOnInit(): void {
    this.resetForm();
  }

  ngOnChanges(): void {
    if (this.isOpen) {
      this.isEditMode = !!this.editingUser;
      if (this.editingUser) {
        this.formData = {
          firstName: this.editingUser.firstName,
          lastName: this.editingUser.lastName,
          email: this.editingUser.email,
          role: this.editingUser.role as "student" | "instructor" | "admin",
          isActive: this.editingUser.isActive,
        };
      } else {
        this.resetForm();
      }
    }
  }

  private resetForm(): void {
    this.formData = {
      firstName: "",
      lastName: "",
      email: "",
      role: "student",
      isActive: true,
    };
    this.errorMessage = "";
    this.isEditMode = false;
  }

  onBackdropClick(): void {
    this.closeModal();
  }

  closeModal(): void {
    this.resetForm();
    this.close.emit();
  }

  onSubmit(form: NgForm): void {
    if (!form.valid) {
      this.errorMessage = "Please fill in all required fields";
      return;
    }

    this.isLoading = true;
    this.errorMessage = "";

    setTimeout(() => {
      this.isLoading = false;
      this.submit.emit(this.formData);
      this.closeModal();
    }, 500);
  }
}
