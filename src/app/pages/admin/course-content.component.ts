import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Module, Lesson, LessonContent } from "../../models";

@Component({
  selector: "app-course-content",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Course Content Builder</h1>
            <p class="text-gray-600 mt-2">Manage course modules and lessons</p>
          </div>
          <button
            (click)="showAddModuleForm = !showAddModuleForm"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + Add Module
          </button>
        </div>

        <!-- Add Module Form -->
        <div *ngIf="showAddModuleForm" class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Add New Module</h2>
          <form (ngSubmit)="saveModule()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Module Title
              </label>
              <input
                type="text"
                [(ngModel)]="moduleForm.title"
                name="title"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                [(ngModel)]="moduleForm.description"
                name="description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
            </div>
            <div class="flex gap-3 justify-end">
              <button
                type="button"
                (click)="showAddModuleForm = false"
                class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Create Module
              </button>
            </div>
          </form>
        </div>

        <!-- Modules List -->
        <div class="space-y-6">
          <div
            *ngFor="let module of modules; let i = index"
            class="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <!-- Module Header -->
            <div
              class="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200"
            >
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4 flex-1">
                  <div class="flex flex-col gap-1 cursor-grab active:cursor-grabbing">
                    <span class="text-xs text-gray-400">⋮⋮</span>
                  </div>
                  <div>
                    <h3 class="font-bold text-gray-900">
                      Module {{ i + 1 }}: {{ module.title }}
                    </h3>
                    <p class="text-sm text-gray-600">
                      {{ module.lessons.length }} lessons
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <button
                    (click)="toggleModule(i)"
                    class="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                  >
                    {{ expandedModule === i ? "Collapse" : "Expand" }}
                  </button>
                  <button
                    (click)="deleteModule(i)"
                    class="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>

            <!-- Module Lessons -->
            <div *ngIf="expandedModule === i" class="p-6 space-y-4">
              <!-- Add Lesson Form -->
              <div
                *ngIf="showLessonFormFor === i"
                class="bg-gray-50 p-4 rounded-lg border-2 border-blue-200"
              >
                <h4 class="font-medium text-gray-900 mb-4">Add New Lesson</h4>
                <form (ngSubmit)="saveLesson(i)" class="space-y-3">
                  <div>
                    <input
                      type="text"
                      [(ngModel)]="lessonForm.title"
                      name="lessonTitle"
                      placeholder="Lesson title"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <textarea
                      [(ngModel)]="lessonForm.description"
                      name="lessonDesc"
                      placeholder="Lesson description"
                      rows="2"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    ></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Content Type
                    </label>
                    <select
                      [(ngModel)]="lessonForm.contentType"
                      name="contentType"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    >
                      <option value="video">Video</option>
                      <option value="text">Text</option>
                      <option value="attachment">Attachment</option>
                      <option value="link">External Link</option>
                    </select>
                  </div>
                  <div>
                    <input
                      type="text"
                      [(ngModel)]="lessonForm.content"
                      name="content"
                      placeholder="Video URL, text content, file URL, or link"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      [(ngModel)]="lessonForm.duration"
                      name="duration"
                      placeholder="Duration (minutes)"
                      min="0"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    />
                  </div>
                  <div class="flex gap-2">
                    <button
                      type="button"
                      (click)="showLessonFormFor = -1"
                      class="flex-1 px-3 py-2 border border-gray-300 rounded text-sm hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      class="flex-1 px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 font-medium"
                    >
                      Add Lesson
                    </button>
                  </div>
                </form>
              </div>

              <!-- Lessons List -->
              <div class="space-y-2">
                <div
                  *ngFor="let lesson of module.lessons; let j = index"
                  class="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <div class="flex flex-col gap-1 pt-1 cursor-grab active:cursor-grabbing">
                    <span class="text-xs text-gray-400">⋮⋮</span>
                  </div>
                  <div class="flex-1">
                    <p class="font-medium text-gray-900">{{ lesson.title }}</p>
                    <p class="text-sm text-gray-600">{{ lesson.description }}</p>
                    <div class="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>
                        {{
                        lesson.content[0]?.type === "video"
                          ? "🎥 Video"
                          : lesson.content[0]?.type === "text"
                            ? "📝 Text"
                            : lesson.content[0]?.type === "attachment"
                              ? "📎 Attachment"
                              : lesson.content[0]?.type === "link"
                                ? "🔗 Link"
                                : "❓ Other"
                      }}
                      </span>
                      <span *ngIf="lesson.duration">{{ lesson.duration }} min</span>
                    </div>
                  </div>
                  <button
                    (click)="deleteLesson(i, j)"
                    class="px-2 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <!-- Add Lesson Button -->
              <button
                (click)="showLessonFormFor = i"
                *ngIf="showLessonFormFor !== i"
                class="w-full px-4 py-2 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
              >
                + Add Lesson
              </button>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="modules.length === 0" class="bg-white rounded-xl shadow-sm p-12 text-center">
          <p class="text-gray-600 text-lg">No modules yet. Create one to get started!</p>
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
export class AdminCourseContentComponent implements OnInit {
  modules: Module[] = [];
  expandedModule: number | null = 0;
  showAddModuleForm = false;
  showLessonFormFor = -1;

  moduleForm = {
    title: "",
    description: "",
  };

  lessonForm = {
    title: "",
    description: "",
    contentType: "video" as "video" | "text" | "attachment" | "link",
    content: "",
    duration: 0,
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get("id");
    this.loadModules();
  }

  loadModules(): void {
    this.modules = [
      {
        id: "1",
        courseId: "1",
        title: "Getting Started",
        description: "Introduction and setup",
        order: 1,
        isPublished: true,
        lessons: [
          {
            id: "l1",
            moduleId: "1",
            title: "Welcome to the Course",
            description: "Introduction video",
            order: 1,
            content: [
              {
                type: "video",
                title: "Welcome",
                content: "https://example.com/video1.mp4",
                order: 1,
              },
            ],
            duration: 5,
            isPublished: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          {
            id: "l2",
            moduleId: "1",
            title: "Setting Up Your Environment",
            description: "Install required tools",
            order: 2,
            content: [
              {
                type: "text",
                title: "Setup Guide",
                content: "Install Node.js and npm...",
                order: 1,
              },
            ],
            duration: 15,
            isPublished: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  toggleModule(index: number): void {
    this.expandedModule = this.expandedModule === index ? null : index;
  }

  saveModule(): void {
    const newModule: Module = {
      id: Math.random().toString(),
      courseId: this.route.snapshot.paramMap.get("id") || "1",
      title: this.moduleForm.title,
      description: this.moduleForm.description,
      order: this.modules.length + 1,
      isPublished: false,
      lessons: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.modules.push(newModule);
    this.moduleForm = { title: "", description: "" };
    this.showAddModuleForm = false;
  }

  saveLesson(moduleIndex: number): void {
    const newLesson: Lesson = {
      id: Math.random().toString(),
      moduleId: this.modules[moduleIndex].id,
      title: this.lessonForm.title,
      description: this.lessonForm.description,
      order: this.modules[moduleIndex].lessons.length + 1,
      content: [
        {
          type: this.lessonForm.contentType,
          title: this.lessonForm.title,
          content: this.lessonForm.content,
          order: 1,
        },
      ],
      duration: this.lessonForm.duration || undefined,
      isPublished: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.modules[moduleIndex].lessons.push(newLesson);
    this.lessonForm = {
      title: "",
      description: "",
      contentType: "video",
      content: "",
      duration: 0,
    };
    this.showLessonFormFor = -1;
  }

  deleteModule(index: number): void {
    if (confirm("Delete this module and all its lessons?")) {
      this.modules.splice(index, 1);
    }
  }

  deleteLesson(moduleIndex: number, lessonIndex: number): void {
    if (confirm("Delete this lesson?")) {
      this.modules[moduleIndex].lessons.splice(lessonIndex, 1);
    }
  }
}
