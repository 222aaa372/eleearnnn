import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Category } from "../../models";

@Component({
  selector: "app-admin-categories",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">
              Categories Management
            </h1>
            <p class="text-gray-600 mt-2">Manage course categories</p>
          </div>
          <button
            (click)="showAddForm = !showAddForm"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + Add Category
          </button>
        </div>

        <!-- Add/Edit Form -->
        <div *ngIf="showAddForm" class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 class="text-xl font-bold text-gray-900 mb-6">
            {{ editingCategory ? "Edit Category" : "Add New Category" }}
          </h2>
          <form (ngSubmit)="saveCategory()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Category Name</label
              >
              <input
                type="text"
                [(ngModel)]="formData.name"
                name="name"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Description</label
              >
              <textarea
                [(ngModel)]="formData.description"
                name="description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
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
                {{ editingCategory ? "Update Category" : "Create Category" }}
              </button>
            </div>
          </form>
        </div>

        <!-- Categories Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            *ngFor="let category of categories"
            class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
          >
            <div class="flex items-start justify-between gap-3 mb-4">
              <h3 class="font-bold text-gray-900 text-lg">{{ category.name }}</h3>
              <span
                class="text-xs font-medium bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
              >
                {{ courseCount(category.id) }} courses
              </span>
            </div>
            <p class="text-gray-600 text-sm mb-6">
              {{ category.description || "No description" }}
            </p>
            <div class="flex gap-2">
              <button
                (click)="editCategory(category)"
                class="flex-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors font-medium"
              >
                Edit
              </button>
              <button
                (click)="deleteCategory(category.id)"
                class="flex-1 px-3 py-2 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        <div *ngIf="categories.length === 0" class="bg-white rounded-xl shadow-sm p-12 text-center">
          <p class="text-gray-600">No categories found</p>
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
export class AdminCategoriesComponent implements OnInit {
  categories: Category[] = [];
  showAddForm = false;
  editingCategory: Category | null = null;

  formData = {
    name: "",
    description: "",
  };

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categories = [
      {
        id: "1",
        name: "Web Development",
        description: "Learn web development with HTML, CSS, JavaScript and modern frameworks",
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Mobile Development",
        description: "Master iOS and Android app development",
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "Data Science",
        description: "Learn data science, machine learning and analytics",
        createdAt: new Date(),
      },
      {
        id: "4",
        name: "Digital Marketing",
        description: "Master digital marketing strategies and tools",
        createdAt: new Date(),
      },
      {
        id: "5",
        name: "UI/UX Design",
        description: "Learn design principles and create beautiful user experiences",
        createdAt: new Date(),
      },
    ];
  }

  saveCategory(): void {
    if (this.editingCategory) {
      const index = this.categories.findIndex(
        (c) => c.id === this.editingCategory?.id,
      );
      if (index !== -1) {
        this.categories[index] = {
          ...this.categories[index],
          name: this.formData.name,
          description: this.formData.description,
        };
      }
    } else {
      const newCategory: Category = {
        id: Math.random().toString(),
        name: this.formData.name,
        description: this.formData.description,
        createdAt: new Date(),
      };
      this.categories.push(newCategory);
    }
    this.cancelEdit();
  }

  editCategory(category: Category): void {
    this.editingCategory = category;
    this.formData = {
      name: category.name,
      description: category.description || "",
    };
    this.showAddForm = true;
  }

  cancelEdit(): void {
    this.editingCategory = null;
    this.showAddForm = false;
    this.formData = {
      name: "",
      description: "",
    };
  }

  deleteCategory(categoryId: string): void {
    if (confirm("Are you sure you want to delete this category?")) {
      this.categories = this.categories.filter((c) => c.id !== categoryId);
    }
  }

  courseCount(categoryId: string): number {
    return Math.floor(Math.random() * 10) + 1;
  }
}
