import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Question, QuestionDifficulty, QuestionType, Quiz } from "../../models";
import { QuizService } from "../../services/quiz.service";
import { QuestionFormModalComponent } from "../../components/question-form-modal.component";

@Component({
  selector: "app-admin-questions",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    QuestionFormModalComponent,
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">
                Questions Library
              </h1>
              <p class="mt-1 text-gray-600">
                Manage all questions across your quizzes
              </p>
            </div>
            <button
              (click)="openAddQuestionForm()"
              class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New Question
            </button>
          </div>

          <!-- Stats -->
          <div class="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div class="bg-blue-50 rounded-lg p-4">
              <p class="text-sm text-gray-600">Total Questions</p>
              <p class="text-2xl font-bold text-blue-600">
                {{ getDisplayQuestions().length }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-4">
              <p class="text-sm text-gray-600">Easy Questions</p>
              <p class="text-2xl font-bold text-green-600">
                {{ getDifficultyCount("easy") }}
              </p>
            </div>
            <div class="bg-yellow-50 rounded-lg p-4">
              <p class="text-sm text-gray-600">Medium Questions</p>
              <p class="text-2xl font-bold text-yellow-600">
                {{ getDifficultyCount("medium") }}
              </p>
            </div>
            <div class="bg-red-50 rounded-lg p-4">
              <p class="text-sm text-gray-600">Hard Questions</p>
              <p class="text-2xl font-bold text-red-600">
                {{ getDifficultyCount("hard") }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="bg-white rounded-lg shadow">
          <!-- Questions List -->
          <div class="overflow-hidden">
            <div
              *ngIf="getDisplayQuestions().length > 0; else noQuestions"
              class="divide-y divide-gray-200"
            >
              <div
                *ngFor="let question of getDisplayQuestions()"
                class="p-6 hover:bg-gray-50 transition-colors border-b border-gray-200"
              >
                <!-- Question Header -->
                <div class="flex items-start justify-between mb-3">
                  <div class="flex-1">
                    <h3 class="text-lg font-semibold text-gray-900">
                      {{ question.question }}
                    </h3>
                    <div class="flex items-center gap-2 flex-wrap mt-2">
                      <span
                        [ngClass]="{
                          'bg-green-100 text-green-700':
                            question.difficulty === 'easy',
                          'bg-yellow-100 text-yellow-700':
                            question.difficulty === 'medium',
                          'bg-red-100 text-red-700':
                            question.difficulty === 'hard',
                        }"
                        class="text-xs px-2 py-1 rounded font-medium"
                      >
                        {{ question.difficulty | titlecase }}
                      </span>
                      <span
                        class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium"
                      >
                        {{ question.points }} pts
                      </span>
                      <span
                        class="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded font-medium"
                      >
                        {{ getTypeLabel(question.type) }}
                      </span>
                      <span
                        class="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium"
                      >
                        📚 Used in
                        {{ (question.quizIds || []).length }} quiz(zes)
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Options Preview -->
                <div *ngIf="question.type !== 'short_answer'" class="ml-0 mb-3">
                  <p class="text-sm font-medium text-gray-700 mb-2">Options:</p>
                  <ul class="space-y-1">
                    <li
                      *ngFor="let option of question.options"
                      class="text-sm text-gray-600"
                    >
                      <span
                        *ngIf="option.isCorrect"
                        class="text-green-600 font-medium"
                        >✓</span
                      >
                      <span *ngIf="!option.isCorrect" class="text-gray-400"
                        >•</span
                      >
                      {{ option.text }}
                    </li>
                  </ul>
                </div>

                <!-- Explanation -->
                <div
                  *ngIf="question.explanation"
                  class="mb-3 bg-blue-50 rounded p-3"
                >
                  <p class="text-sm font-medium text-blue-900">Explanation:</p>
                  <p class="text-sm text-blue-800 mt-1">
                    {{ question.explanation }}
                  </p>
                </div>

                <!-- Actions -->
                <div
                  class="flex items-center gap-2 pt-3 border-t border-gray-200"
                >
                  <button
                    (click)="editQuestion(question)"
                    class="px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 rounded font-medium transition-colors"
                  >
                    ✎ Edit
                  </button>
                  <button
                    (click)="deleteQuestion(question.id)"
                    class="px-3 py-1 text-sm bg-red-100 text-red-700 hover:bg-red-200 rounded font-medium transition-colors"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>

            <ng-template #noQuestions>
              <div class="text-center py-12">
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
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  ></path>
                </svg>
                <h3 class="mt-2 text-sm font-medium text-gray-900">
                  No questions yet
                </h3>
                <p class="mt-1 text-sm text-gray-600">
                  Create your first question to get started
                </p>
                <button
                  (click)="openAddQuestionForm()"
                  class="mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  + Add New Question
                </button>
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </div>

    <!-- Question Form Modal with Quiz Selection -->
    <div
      *ngIf="showQuestionForm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      (click)="closeQuestionForm()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[95vh] overflow-y-auto flex flex-col"
        (click)="$event.stopPropagation()"
      >
        <!-- Form Container -->
        <div class="flex-1 overflow-y-auto">
          <!-- Question Form -->
          <app-question-form-modal
            [isOpen]="true"
            [editingQuestion]="selectedQuestion"
            [globalMode]="true"
            (close)="closeQuestionForm()"
            (submit)="onQuestionFormSubmit($event)"
          ></app-question-form-modal>
        </div>

        <!-- Quiz Selection Section -->
        <div
          *ngIf="!selectedQuestion || !selectedQuestion.quizIds?.length"
          class="border-t border-gray-200 px-6 py-6 bg-gray-50"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-4">
            {{
              selectedQuestion ? "Add to Quizzes" : "Add to Quizzes (Optional)"
            }}
          </h3>
          <div
            class="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto"
          >
            <div
              *ngFor="let quiz of allQuizzes"
              class="flex items-center gap-3 bg-white p-3 rounded border border-gray-200"
            >
              <input
                type="checkbox"
                [checked]="isQuizSelected(quiz.id)"
                (change)="toggleQuiz(quiz.id)"
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                [id]="'quiz_' + quiz.id"
              />
              <label
                [for]="'quiz_' + quiz.id"
                class="flex-1 text-sm font-medium text-gray-900 cursor-pointer"
              >
                {{ quiz.title }}
              </label>
            </div>
          </div>
          <p class="text-xs text-gray-600 mt-3">
            Select quizzes where this question will be available. You can change
            this later.
          </p>
        </div>
      </div>
    </div>
  `,
})
export class AdminQuestionsComponent implements OnInit {
  allQuestions: Question[] = [];
  allQuizzes: Quiz[] = [];
  selectedQuizzes: Set<string> = new Set();
  showQuestionForm = false;
  selectedQuestion: Question | null = null;
  toastMessage = "";
  toastType: "success" | "error" = "success";

  constructor(private quizService: QuizService) {}

  ngOnInit(): void {
    this.loadQuestions();
    this.loadQuizzes();
  }

  loadQuestions(): void {
    this.quizService.getAllQuestions().subscribe((questions) => {
      this.allQuestions = questions;
    });
  }

  loadQuizzes(): void {
    this.quizService.getQuizzes().subscribe((quizzes) => {
      this.allQuizzes = quizzes;
    });
  }

  getDisplayQuestions(): Question[] {
    return this.allQuestions.filter((q) => q.question?.trim());
  }

  getTypeLabel(type: string): string {
    const labels: Record<string, string> = {
      single_choice: "Single Choice",
      multiple_choice: "Multiple Choice",
      true_false: "True/False",
      short_answer: "Short Answer",
    };
    return labels[type] || type;
  }

  getDifficultyCount(difficulty: string): number {
    return this.getDisplayQuestions().filter((q) => q.difficulty === difficulty)
      .length;
  }

  openAddQuestionForm(): void {
    this.selectedQuestion = null;
    this.selectedQuizzes.clear();
    this.showQuestionForm = true;
  }

  editQuestion(question: Question): void {
    this.selectedQuestion = question;
    this.selectedQuizzes = new Set(question.quizIds || []);
    this.showQuestionForm = true;
  }

  closeQuestionForm(): void {
    this.showQuestionForm = false;
    this.selectedQuestion = null;
    this.selectedQuizzes.clear();
  }

  isQuizSelected(quizId: string): boolean {
    return this.selectedQuizzes.has(quizId);
  }

  toggleQuiz(quizId: string): void {
    if (this.selectedQuizzes.has(quizId)) {
      this.selectedQuizzes.delete(quizId);
    } else {
      this.selectedQuizzes.add(quizId);
    }
  }

  onQuestionFormSubmit(question: Question): void {
    question.quizIds = Array.from(this.selectedQuizzes);
    this.handleQuestionSubmit(question);
  }

  handleQuestionSubmit(question: Question): void {
    if (this.selectedQuestion) {
      const quizId = this.selectedQuestion.quizIds?.[0];
      if (quizId) {
        this.quizService
          .updateQuestion(quizId, question.id, question)
          .subscribe(() => {
            this.loadQuestions();
            this.showToast("Question updated successfully!", "success");
            this.closeQuestionForm();
          });
      } else {
        this.loadQuestions();
        this.showToast("Question updated successfully!", "success");
        this.closeQuestionForm();
      }
    } else {
      const { id, ...questionWithoutId } = question;
      this.quizService.addGlobalQuestion(questionWithoutId).subscribe(() => {
        this.loadQuestions();
        this.showToast("Question added successfully!", "success");
        this.closeQuestionForm();
      });
    }
  }

  deleteQuestion(questionId: string): void {
    const question = this.allQuestions.find((q) => q.id === questionId);
    if (
      confirm(
        `Are you sure you want to delete this question? "${question?.question}"`,
      )
    ) {
      this.quizService.deleteGlobalQuestion(questionId).subscribe(() => {
        this.loadQuestions();
        this.showToast("Question deleted successfully!", "success");
      });
    }
  }

  showToast(message: string, type: "success" | "error"): void {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => {
      this.toastMessage = "";
    }, 3000);
  }
}
