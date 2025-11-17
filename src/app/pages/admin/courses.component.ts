import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Course, Category } from "../../models";

@Component({
  selector: "app-admin-courses",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Courses Management</h1>
            <p class="text-gray-600 mt-2">Create and manage all courses</p>
          </div>
          <button
            (click)="showAddCourseForm = !showAddCourseForm"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + Add Course
          </button>
        </div>

        <!-- Add/Edit Course Form -->
        <div
          *ngIf="showAddCourseForm"
          class="bg-white rounded-xl shadow-sm p-6 mb-8"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-6">
            {{ editingCourse ? "Edit Course" : "Add New Course" }}
          </h2>
          <form (ngSubmit)="saveCourse()" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Course Title</label
                >
                <input
                  type="text"
                  [(ngModel)]="formData.title"
                  name="title"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Description</label
                >
                <textarea
                  [(ngModel)]="formData.description"
                  name="description"
                  required
                  rows="4"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                ></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Category</label
                >
                <select
                  [(ngModel)]="formData.categoryId"
                  name="categoryId"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select Category</option>
                  <option
                    *ngFor="let cat of categories"
                    [value]="cat.id"
                  >
                    {{ cat.name }}
                  </option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Difficulty Level</label
                >
                <select
                  [(ngModel)]="formData.difficulty"
                  name="difficulty"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Tags (comma-separated)</label
                >
                <input
                  type="text"
                  [(ngModel)]="tagsInput"
                  name="tags"
                  placeholder="e.g., web-development, javascript"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Requirements (comma-separated)</label
                >
                <input
                  type="text"
                  [(ngModel)]="requirementsInput"
                  name="requirements"
                  placeholder="e.g., Basic HTML knowledge"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div class="md:col-span-2">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    [(ngModel)]="formData.isPublished"
                    name="isPublished"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Publish this course</span
                  >
                </label>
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
                {{ editingCourse ? "Update Course" : "Create Course" }}
              </button>
            </div>
          </form>
        </div>

        <!-- Search -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            placeholder="Search courses..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <!-- Courses Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            *ngFor="let course of filteredCourses"
            class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
          >
            <div
              class="h-40 bg-gradient-to-br from-blue-500 to-blue-600 relative"
            >
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-white text-sm font-medium">
                  {{ course.title.substring(0, 3).toUpperCase() }}
                </span>
              </div>
            </div>
            <div class="p-6">
              <div class="flex items-start justify-between gap-2 mb-3">
                <h3 class="font-bold text-gray-900 text-lg flex-1">
                  {{ course.title }}
                </h3>
                <span
                  class="text-xs font-semibold px-3 py-1 rounded-full"
                  [ngClass]="
                    course.isPublished
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  "
                >
                  {{ course.isPublished ? "Published" : "Draft" }}
                </span>
              </div>
              <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                {{ course.description }}
              </p>
              <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span class="capitalize">{{ course.difficulty }}</span>
                <span>{{ course.enrollmentCount || 0 }} enrolled</span>
              </div>
              <div class="flex gap-2">
                <button
                  (click)="editCourse(course)"
                  class="flex-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors font-medium"
                >
                  Edit
                </button>
                <button
                  routerLink="/admin/courses/{{ course.id }}"
                  class="flex-1 px-3 py-2 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors font-medium"
                >
                  Content
                </button>
                <button
                  (click)="deleteCourse(course.id)"
                  class="flex-1 px-3 py-2 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          *ngIf="filteredCourses.length === 0"
          class="bg-white rounded-xl shadow-sm p-12 text-center"
        >
          <p class="text-gray-600">No courses found</p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `,
  ],
})
export class AdminCoursesComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  categories: Category[] = [];
  searchQuery = "";
  showAddCourseForm = false;
  editingCourse: Course | null = null;
  tagsInput = "";
  requirementsInput = "";

  formData = {
    title: "",
    description: "",
    categoryId: "",
    difficulty: "beginner" as "beginner" | "intermediate" | "advanced",
    isPublished: false,
  };

  ngOnInit(): void {
    this.loadCategories();
    this.loadCourses();
  }

  loadCategories(): void {
    this.categories = [
      {
        id: "1",
        name: "Web Development",
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Mobile Development",
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "Data Science",
        createdAt: new Date(),
      },
      {
        id: "4",
        name: "Digital Marketing",
        createdAt: new Date(),
      },
    ];
  }

  loadCourses(): void {
    this.courses = [
      {
        id: "1",
        title: "Advanced Web Development",
        description: "Master modern web development with Angular, React and Vue",
        category: this.categories[0],
        difficulty: "advanced",
        tags: ["web", "javascript"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 45,
      },
      {
        id: "2",
        title: "Digital Marketing Fundamentals",
        description: "Learn the basics of digital marketing and online promotion",
        category: this.categories[3],
        difficulty: "beginner",
        tags: ["marketing"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 120,
      },
    ];
    this.filterCourses();
  }

  filterCourses(): void {
    this.filteredCourses = this.courses.filter((course) =>
      course.title.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }

  saveCourse(): void {
    const tags = this.tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t);
    const requirements = this.requirementsInput
      .split(",")
      .map((r) => r.trim())
      .filter((r) => r);

    const selectedCategory =
      this.categories.find((c) => c.id === this.formData.categoryId) ||
      this.categories[0];

    if (this.editingCourse) {
      const index = this.courses.findIndex((c) => c.id === this.editingCourse?.id);
      if (index !== -1) {
        this.courses[index] = {
          ...this.courses[index],
          title: this.formData.title,
          description: this.formData.description,
          category: selectedCategory,
          difficulty: this.formData.difficulty,
          tags,
          requirements,
          isPublished: this.formData.isPublished,
          updatedAt: new Date(),
        };
      }
    } else {
      const newCourse: Course = {
        id: Math.random().toString(),
        title: this.formData.title,
        description: this.formData.description,
        category: selectedCategory,
        difficulty: this.formData.difficulty,
        tags,
        requirements,
        isPublished: this.formData.isPublished,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 0,
      };
      this.courses.push(newCourse);
    }
    this.cancelEdit();
    this.filterCourses();
  }

  editCourse(course: Course): void {
    this.editingCourse = course;
    this.formData = {
      title: course.title,
      description: course.description,
      categoryId: course.category.id,
      difficulty: course.difficulty,
      isPublished: course.isPublished,
    };
    this.tagsInput = course.tags.join(", ");
    this.requirementsInput = (course.requirements || []).join(", ");
    this.showAddCourseForm = true;
  }

  cancelEdit(): void {
    this.editingCourse = null;
    this.showAddCourseForm = false;
    this.formData = {
      title: "",
      description: "",
      categoryId: "",
      difficulty: "beginner",
      isPublished: false,
    };
    this.tagsInput = "";
    this.requirementsInput = "";
  }

  deleteCourse(courseId: string): void {
    if (confirm("Are you sure you want to delete this course?")) {
      this.courses = this.courses.filter((c) => c.id !== courseId);
      this.filterCourses();
    }
  }
}
