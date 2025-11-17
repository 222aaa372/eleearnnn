import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Course } from "../../models";

@Component({
  selector: "app-student-courses",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
            Explore Courses 📚
          </h1>
          <p class="text-gray-600 mt-2">Find the perfect course for your learning journey</p>
        </div>

        <!-- Search and Filters -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (ngModelChange)="filterCourses()"
              placeholder="Search courses..."
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <select
              [(ngModel)]="selectedCategory"
              (ngModelChange)="filterCourses()"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">All Categories</option>
              <option value="web">Web Development</option>
              <option value="mobile">Mobile Development</option>
              <option value="data">Data Science</option>
              <option value="marketing">Digital Marketing</option>
            </select>
            <select
              [(ngModel)]="selectedDifficulty"
              (ngModelChange)="filterCourses()"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <!-- Courses Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            *ngFor="let course of filteredCourses"
            class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
          >
            <!-- Course Image -->
            <div
              class="h-48 bg-gradient-to-br from-blue-500 to-blue-600 relative flex items-center justify-center"
            >
              <span class="text-white font-bold text-2xl">
                {{ course.title.substring(0, 2).toUpperCase() }}
              </span>
            </div>

            <!-- Course Info -->
            <div class="p-6">
              <div class="flex items-start justify-between gap-2 mb-3">
                <h3 class="font-bold text-gray-900 text-lg flex-1">
                  {{ course.title }}
                </h3>
                <span
                  class="text-xs font-semibold px-2 py-1 rounded-full"
                  [ngClass]="
                    course.difficulty === 'beginner'
                      ? 'bg-green-100 text-green-700'
                      : course.difficulty === 'intermediate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                  "
                >
                  {{ course.difficulty | titlecase }}
                </span>
              </div>

              <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                {{ course.description }}
              </p>

              <!-- Rating and Count -->
              <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div class="flex items-center gap-1">
                  <span class="text-yellow-400">★</span>
                  <span>{{ course.rating || 4.5 }} ({{ course.enrollmentCount || 0 }} reviews)</span>
                </div>
              </div>

              <!-- Requirements -->
              <div class="mb-4 text-sm">
                <p class="text-gray-600">Requirements:</p>
                <p class="text-gray-500 text-xs">
                  {{ course.requirements && course.requirements.length > 0
                    ? course.requirements[0]
                    : "No prerequisites" }}
                </p>
              </div>

              <!-- Enroll Button -->
              <button
                class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>

        <div
          *ngIf="filteredCourses.length === 0"
          class="bg-white rounded-xl shadow-sm p-12 text-center"
        >
          <p class="text-gray-600 text-lg">No courses found matching your criteria</p>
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
export class StudentCoursesComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  searchQuery = "";
  selectedCategory = "";
  selectedDifficulty = "";

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courses = [
      {
        id: "1",
        title: "Advanced Web Development",
        description: "Master modern web development with Angular, React and Vue.js",
        category: { id: "1", name: "Web Development", createdAt: new Date() },
        difficulty: "advanced",
        tags: ["web", "javascript"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 234,
        rating: 4.8,
      },
      {
        id: "2",
        title: "React Fundamentals",
        description: "Learn React from scratch and build amazing user interfaces",
        category: { id: "1", name: "Web Development", createdAt: new Date() },
        difficulty: "beginner",
        tags: ["react", "javascript"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 456,
        rating: 4.9,
      },
      {
        id: "3",
        title: "Digital Marketing Fundamentals",
        description: "Learn the basics of digital marketing and online promotion",
        category: { id: "4", name: "Digital Marketing", createdAt: new Date() },
        difficulty: "beginner",
        tags: ["marketing"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 567,
        rating: 4.6,
      },
      {
        id: "4",
        title: "Mobile App Development",
        description: "Build native mobile apps with Swift and Kotlin",
        category: { id: "2", name: "Mobile Development", createdAt: new Date() },
        difficulty: "intermediate",
        tags: ["mobile", "ios", "android"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        modules: [],
        enrollmentCount: 234,
        rating: 4.7,
      },
    ];
    this.filterCourses();
  }

  filterCourses(): void {
    this.filteredCourses = this.courses.filter((course) => {
      const matchesSearch = course.title
        .toLowerCase()
        .includes(this.searchQuery.toLowerCase());
      const matchesCategory =
        !this.selectedCategory ||
        course.category.name.toLowerCase().includes(this.selectedCategory.toLowerCase());
      const matchesDifficulty =
        !this.selectedDifficulty || course.difficulty === this.selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }
}
