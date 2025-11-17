import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-student-course-detail",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Course Header -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Course Info -->
            <div class="md:col-span-2">
              <h1 class="text-3xl font-bold text-gray-900 mb-3">
                Advanced Web Development
              </h1>
              <p class="text-gray-600 mb-4 text-lg">
                Master modern web development with Angular, React and Vue.js.
                Learn to build scalable and performant web applications.
              </p>
              <div class="flex items-center gap-6">
                <div>
                  <p class="text-sm text-gray-600">Instructor</p>
                  <p class="font-medium text-gray-900">John Instructor</p>
                </div>
                <div>
                  <p class="text-sm text-gray-600">Rating</p>
                  <p class="font-medium text-gray-900">★★★★★ 4.8</p>
                </div>
                <div>
                  <p class="text-sm text-gray-600">Students</p>
                  <p class="font-medium text-gray-900">2,340 enrolled</p>
                </div>
              </div>
            </div>

            <!-- Progress Card -->
            <div class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
              <h3 class="font-bold text-gray-900 mb-4">Your Progress</h3>
              <div class="text-center mb-4">
                <div class="w-24 h-24 mx-auto relative flex items-center justify-center">
                  <svg class="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#e5e7eb"
                      stroke-width="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#3b82f6"
                      stroke-width="8"
                      stroke-dasharray="85.4 314"
                      stroke-linecap="round"
                    />
                  </svg>
                  <span class="absolute text-2xl font-bold text-blue-600">65%</span>
                </div>
              </div>
              <p class="text-sm text-gray-600 text-center mb-4">
                13 of 20 lessons completed
              </p>
              <button class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Continue Learning
              </button>
            </div>
          </div>
        </div>

        <!-- Course Content -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Curriculum -->
          <div class="lg:col-span-2">
            <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Curriculum</h2>

              <!-- Module 1 -->
              <div class="mb-6 border border-gray-200 rounded-lg overflow-hidden">
                <button
                  (click)="toggleModule(1)"
                  class="w-full text-left px-4 py-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between font-medium"
                >
                  <span class="text-gray-900">Module 1: HTML & CSS Basics</span>
                  <span [class.rotate-180]="expandedModule === 1" class="transition-transform">
                    ▼
                  </span>
                </button>
                <div
                  *ngIf="expandedModule === 1"
                  class="p-4 space-y-3 bg-white"
                >
                  <div
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 cursor-pointer"
                  >
                    <span class="text-green-600 font-bold">✓</span>
                    <span class="flex-1 text-gray-700">Lesson 1: Introduction to HTML</span>
                    <span class="text-sm text-gray-500">15 min</span>
                  </div>
                  <div
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 cursor-pointer"
                  >
                    <span class="text-green-600 font-bold">✓</span>
                    <span class="flex-1 text-gray-700">Lesson 2: HTML Structure</span>
                    <span class="text-sm text-gray-500">20 min</span>
                  </div>
                  <div
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 cursor-pointer"
                  >
                    <span class="text-gray-400">◯</span>
                    <span class="flex-1 text-gray-700">Lesson 3: CSS Styling</span>
                    <span class="text-sm text-gray-500">25 min</span>
                  </div>
                </div>
              </div>

              <!-- Module 2 -->
              <div class="mb-6 border border-gray-200 rounded-lg overflow-hidden">
                <button
                  (click)="toggleModule(2)"
                  class="w-full text-left px-4 py-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between font-medium"
                >
                  <span class="text-gray-900">Module 2: JavaScript Fundamentals</span>
                  <span [class.rotate-180]="expandedModule === 2" class="transition-transform">
                    ▼
                  </span>
                </button>
                <div
                  *ngIf="expandedModule === 2"
                  class="p-4 space-y-3 bg-white"
                >
                  <div
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 cursor-pointer"
                  >
                    <span class="text-blue-600">→</span>
                    <span class="flex-1 text-gray-700">Lesson 1: JS Basics</span>
                    <span class="text-sm text-gray-500">30 min</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Video Player -->
            <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-4">
                Now Playing: Introduction to HTML
              </h2>
              <div class="bg-black rounded-lg overflow-hidden mb-4 h-96 flex items-center justify-center">
                <div class="text-center">
                  <svg
                    class="w-16 h-16 text-white mx-auto mb-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"
                    ></path>
                  </svg>
                  <p class="text-white">Video Player</p>
                  <p class="text-gray-400 text-sm">15:30 / 15:30</p>
                </div>
              </div>
              <button class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium mb-3">
                Mark as Complete
              </button>
              <p class="text-sm text-gray-600">
                Learn the fundamentals of HTML and how to structure web pages properly.
              </p>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Requirements -->
            <div class="bg-white rounded-xl shadow-sm p-6">
              <h3 class="font-bold text-gray-900 mb-4">Requirements</h3>
              <ul class="space-y-2 text-sm text-gray-600">
                <li class="flex items-start gap-2">
                  <span class="text-blue-600 mt-1">✓</span>
                  <span>Basic computer skills</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-blue-600 mt-1">✓</span>
                  <span>Text editor (VS Code)</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-blue-600 mt-1">✓</span>
                  <span>Web browser</span>
                </li>
              </ul>
            </div>

            <!-- Resources -->
            <div class="bg-white rounded-xl shadow-sm p-6">
              <h3 class="font-bold text-gray-900 mb-4">Resources</h3>
              <div class="space-y-2">
                <a
                  href="#"
                  class="flex items-center gap-2 p-2 rounded hover:bg-gray-50 text-gray-700 text-sm"
                >
                  <span>📄</span> Course Materials
                </a>
                <a
                  href="#"
                  class="flex items-center gap-2 p-2 rounded hover:bg-gray-50 text-gray-700 text-sm"
                >
                  <span>💬</span> Discussion Forum
                </a>
                <a
                  href="#"
                  class="flex items-center gap-2 p-2 rounded hover:bg-gray-50 text-gray-700 text-sm"
                >
                  <span>❓</span> FAQ
                </a>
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
export class StudentCourseDetailComponent implements OnInit {
  expandedModule: number | null = 1;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get("id");
  }

  toggleModule(moduleId: number): void {
    this.expandedModule = this.expandedModule === moduleId ? null : moduleId;
  }
}
