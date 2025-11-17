import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Quiz, Question } from "../../models";

@Component({
  selector: "app-admin-quizzes",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Quizzes Management</h1>
            <p class="text-gray-600 mt-2">Create and manage course quizzes</p>
          </div>
          <button
            (click)="showAddQuizForm = !showAddQuizForm"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            + Add Quiz
          </button>
        </div>

        <!-- Add/Edit Quiz Form -->
        <div *ngIf="showAddQuizForm" class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 class="text-xl font-bold text-gray-900 mb-6">
            {{ editingQuiz ? "Edit Quiz" : "Add New Quiz" }}
          </h2>
          <form (ngSubmit)="saveQuiz()" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Quiz Title</label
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
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                ></textarea>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Passing Score (%)</label
                >
                <input
                  type="number"
                  [(ngModel)]="formData.passingScore"
                  name="passingScore"
                  min="0"
                  max="100"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Duration (minutes)</label
                >
                <input
                  type="number"
                  [(ngModel)]="formData.duration"
                  name="duration"
                  min="0"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div class="md:col-span-2 space-y-3">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    [(ngModel)]="formData.shuffleQuestions"
                    name="shuffleQuestions"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Shuffle questions</span
                  >
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    [(ngModel)]="formData.allowRetake"
                    name="allowRetake"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Allow retake</span
                  >
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    [(ngModel)]="formData.isPublished"
                    name="isPublished"
                    class="w-4 h-4 border border-gray-300 rounded"
                  />
                  <span class="text-sm font-medium text-gray-700"
                    >Publish quiz</span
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
                {{ editingQuiz ? "Update Quiz" : "Create Quiz" }}
              </button>
            </div>
          </form>
        </div>

        <!-- Search -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            placeholder="Search quizzes..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <!-- Quizzes Table -->
        <div class="bg-white rounded-xl shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Title
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Questions
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Passing Score
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Duration
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  *ngFor="let quiz of filteredQuizzes"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-4 font-medium text-gray-900">
                    {{ quiz.title }}
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {{ quiz.questions.length }} questions
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {{ quiz.passingScore }}%
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {{ quiz.duration ? quiz.duration + " min" : "No limit" }}
                  </td>
                  <td class="px-6 py-4">
                    <span
                      class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium"
                      [ngClass]="
                        quiz.isPublished
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      "
                    >
                      {{ quiz.isPublished ? "Published" : "Draft" }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex gap-2">
                      <button
                        (click)="editQuiz(quiz)"
                        class="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        routerLink="/admin/quizzes/{{ quiz.id }}"
                        class="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors"
                      >
                        Questions
                      </button>
                      <button
                        (click)="deleteQuiz(quiz.id)"
                        class="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div *ngIf="filteredQuizzes.length === 0" class="p-8 text-center">
            <p class="text-gray-600">No quizzes found</p>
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
export class AdminQuizzesComponent implements OnInit {
  quizzes: Quiz[] = [];
  filteredQuizzes: Quiz[] = [];
  searchQuery = "";
  showAddQuizForm = false;
  editingQuiz: Quiz | null = null;

  formData = {
    title: "",
    description: "",
    passingScore: 70,
    duration: undefined as number | undefined,
    shuffleQuestions: false,
    allowRetake: false,
    isPublished: false,
  };

  ngOnInit(): void {
    this.loadQuizzes();
  }

  loadQuizzes(): void {
    this.quizzes = [
      {
        id: "1",
        title: "Web Development Basics",
        description: "Test your knowledge of HTML, CSS and JavaScript",
        passingScore: 70,
        shuffleQuestions: true,
        allowRetake: true,
        duration: 30,
        questions: [
          {
            id: "q1",
            quizId: "1",
            type: "multiple_choice",
            question: "What does HTML stand for?",
            order: 1,
            options: [
              { id: "o1", text: "Hyper Text Markup Language", isCorrect: true },
              { id: "o2", text: "High Tech Markup Language", isCorrect: false },
              { id: "o3", text: "Home Tool Markup Language", isCorrect: false },
            ],
          },
        ],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "2",
        title: "React Fundamentals",
        description: "Assessment for React basics",
        passingScore: 75,
        shuffleQuestions: false,
        allowRetake: false,
        duration: 45,
        questions: [],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    this.filterQuizzes();
  }

  filterQuizzes(): void {
    this.filteredQuizzes = this.quizzes.filter((quiz) =>
      quiz.title.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }

  saveQuiz(): void {
    if (this.editingQuiz) {
      const index = this.quizzes.findIndex((q) => q.id === this.editingQuiz?.id);
      if (index !== -1) {
        this.quizzes[index] = {
          ...this.quizzes[index],
          title: this.formData.title,
          description: this.formData.description,
          passingScore: this.formData.passingScore,
          duration: this.formData.duration,
          shuffleQuestions: this.formData.shuffleQuestions,
          allowRetake: this.formData.allowRetake,
          isPublished: this.formData.isPublished,
          updatedAt: new Date(),
        };
      }
    } else {
      const newQuiz: Quiz = {
        id: Math.random().toString(),
        title: this.formData.title,
        description: this.formData.description,
        passingScore: this.formData.passingScore,
        duration: this.formData.duration,
        shuffleQuestions: this.formData.shuffleQuestions,
        allowRetake: this.formData.allowRetake,
        isPublished: this.formData.isPublished,
        questions: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.quizzes.push(newQuiz);
    }
    this.cancelEdit();
    this.filterQuizzes();
  }

  editQuiz(quiz: Quiz): void {
    this.editingQuiz = quiz;
    this.formData = {
      title: quiz.title,
      description: quiz.description || "",
      passingScore: quiz.passingScore,
      duration: quiz.duration,
      shuffleQuestions: quiz.shuffleQuestions,
      allowRetake: quiz.allowRetake,
      isPublished: quiz.isPublished,
    };
    this.showAddQuizForm = true;
  }

  cancelEdit(): void {
    this.editingQuiz = null;
    this.showAddQuizForm = false;
    this.formData = {
      title: "",
      description: "",
      passingScore: 70,
      duration: undefined,
      shuffleQuestions: false,
      allowRetake: false,
      isPublished: false,
    };
  }

  deleteQuiz(quizId: string): void {
    if (confirm("Are you sure you want to delete this quiz?")) {
      this.quizzes = this.quizzes.filter((q) => q.id !== quizId);
      this.filterQuizzes();
    }
  }
}
