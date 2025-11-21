import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { QuizService } from "../../services/quiz.service";
import { Quiz, Question } from "../../models";
import { QuestionFormModalComponent } from "../../components/question-form-modal.component";

@Component({
  selector: "app-admin-manage-questions",
  standalone: true,
  imports: [CommonModule, RouterModule, QuestionFormModalComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex items-center justify-between">
            <div>
              <a
                href="/admin/quizzes"
                class="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-block"
              >
                ← Back to Quizzes
              </a>
              <h1 class="text-3xl font-bold text-gray-900">Manage Questions</h1>
              <p class="text-gray-600 mt-2">Quiz: {{ quiz?.title }}</p>
            </div>
            <button
              (click)="openAddQuestionForm()"
              class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New Question
            </button>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <div class="bg-blue-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Questions</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ quiz?.questions?.length || 0 }}
              </p>
            </div>
            <div class="bg-yellow-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Points</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ getTotalPoints() }}
              </p>
            </div>
            <div class="bg-purple-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Easy Questions</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ getDifficultyCount('easy') }}
              </p>
            </div>
            <div class="bg-red-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Hard Questions</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ getDifficultyCount('hard') }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- View Toggle -->
        <div class="flex gap-2 mb-6">
          <button
            (click)="viewMode = 'list'"
            [ngClass]="{
              'bg-blue-600 text-white': viewMode === 'list',
              'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50': viewMode !== 'list',
            }"
            class="px-4 py-2 rounded-lg font-medium transition-colors"
          >
            📋 List View
          </button>
          <button
            (click)="viewMode = 'table'"
            [ngClass]="{
              'bg-blue-600 text-white': viewMode === 'table',
              'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50': viewMode !== 'table',
            }"
            class="px-4 py-2 rounded-lg font-medium transition-colors"
          >
            📊 Table View
          </button>
        </div>

        <!-- List View -->
        <div *ngIf="viewMode === 'list'" class="space-y-4">
          <div
            *ngIf="getDisplayQuestions().length > 0; else noQuestionsMessage"
            class="space-y-4"
          >
            <div
              *ngFor="let question of getDisplayQuestions(); let i = index"
              class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <!-- Question Header -->
              <div class="flex items-start gap-4 mb-4">
                <div
                  class="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm"
                >
                  {{ i + 1 }}
                </div>
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">
                    {{ question.question }}
                  </h3>

                  <!-- Metadata -->
                  <div class="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': question.difficulty === 'easy',
                        'bg-yellow-100 text-yellow-700': question.difficulty === 'medium',
                        'bg-red-100 text-red-700': question.difficulty === 'hard',
                      }"
                      class="text-xs px-3 py-1 rounded-full font-medium"
                    >
                      {{ question.difficulty | titlecase }} Difficulty
                    </span>
                    <span class="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                      {{ question.points }} points
                    </span>
                    <span class="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium">
                      {{ getTypeLabel(question.type) }}
                    </span>
                    <span class="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-medium">
                      📚 Used in {{ (question.quizIds || []).length }} quiz(zes)
                    </span>
                  </div>

                  <!-- Question Details -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 bg-gray-50 p-4 rounded-lg">
                    <div *ngIf="question.type !== 'short_answer'">
                      <p class="text-sm font-medium text-gray-700 mb-2">Options:</p>
                      <ul class="space-y-1">
                        <li *ngFor="let option of question.options" class="text-sm text-gray-600">
                          <span
                            *ngIf="option.isCorrect"
                            class="inline-block w-4 h-4 bg-green-100 text-green-700 rounded text-xs font-bold mr-2 text-center"
                          >
                            ✓
                          </span>
                          <span *ngIf="!option.isCorrect" class="inline-block w-5 mr-2"></span>
                          {{ option.text }}
                        </li>
                      </ul>
                    </div>

                    <div *ngIf="question.type === 'short_answer' || question.type === 'true_false'">
                      <p class="text-sm font-medium text-gray-700 mb-2">Correct Answer:</p>
                      <p class="text-sm text-gray-600 bg-white p-2 rounded">
                        {{ question.correctAnswer }}
                      </p>
                    </div>

                    <div *ngIf="question.explanation">
                      <p class="text-sm font-medium text-gray-700 mb-2">Explanation:</p>
                      <p class="text-sm text-gray-600">{{ question.explanation }}</p>
                    </div>

                    <div *ngIf="question.hint">
                      <p class="text-sm font-medium text-gray-700 mb-2">Hint:</p>
                      <p class="text-sm text-gray-600">{{ question.hint }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex items-center gap-2 pt-4 border-t border-gray-200">
                <button
                  (click)="editQuestion(question)"
                  class="px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-sm"
                  title="Edit question"
                >
                  ✎ Edit
                </button>

                <button
                  (click)="deleteQuestion(question.id)"
                  class="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-sm"
                  title="Delete question"
                >
                  🗑 Delete
                </button>

                <div class="flex-1"></div>

                <button
                  (click)="moveQuestion(question.id, 'up')"
                  [disabled]="i === 0"
                  class="px-3 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded font-medium transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Move up"
                >
                  ↑ Move Up
                </button>

                <button
                  (click)="moveQuestion(question.id, 'down')"
                  [disabled]="i === ((quiz?.questions || []).length - 1)"
                  class="px-3 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded font-medium transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Move down"
                >
                  Move Down ↓
                </button>
              </div>
            </div>
          </div>

          <ng-template #noQuestionsMessage>
            <div class="bg-white rounded-lg shadow-sm p-12 text-center">
              <svg
                class="mx-auto h-16 w-16 text-gray-400 mb-4"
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
              <h3 class="text-lg font-semibold text-gray-900">No questions yet</h3>
              <p class="text-gray-600 mt-2 mb-6">Start by adding your first question to this quiz</p>
              <button
                (click)="openAddQuestionForm()"
                class="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors inline-block"
              >
                + Add First Question
              </button>
            </div>
          </ng-template>
        </div>

        <!-- Table View -->
        <div *ngIf="viewMode === 'table'" class="bg-white rounded-lg shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">#</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Question</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Difficulty</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Points</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Used in</th>
                  <th class="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  *ngFor="let question of getDisplayQuestions(); let i = index"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-4 text-sm font-semibold text-gray-600">{{ i + 1 }}</td>
                  <td class="px-6 py-4 text-sm">
                    <p class="font-medium text-gray-900">{{ question.question }}</p>
                    <p *ngIf="question.explanation" class="text-xs text-gray-500 mt-1">
                      {{ question.explanation | slice: 0:50 }}...
                    </p>
                  </td>
                  <td class="px-6 py-4 text-sm">
                    <span class="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded font-medium">
                      {{ getTypeLabel(question.type) }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': question.difficulty === 'easy',
                        'bg-yellow-100 text-yellow-700': question.difficulty === 'medium',
                        'bg-red-100 text-red-700': question.difficulty === 'hard',
                      }"
                      class="text-xs px-2 py-1 rounded font-medium"
                    >
                      {{ question.difficulty | titlecase }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm font-medium text-gray-900">{{ question.points }}</td>
                  <td class="px-6 py-4 text-sm">
                    <span class="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium">
                      {{ (question.quizIds || []).length }} quiz(zes)
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-2">
                      <button
                        (click)="editQuestion(question)"
                        class="text-blue-600 hover:text-blue-700 font-medium text-xs"
                      >
                        Edit
                      </button>
                      <button
                        (click)="deleteQuestion(question.id)"
                        class="text-red-600 hover:text-red-700 font-medium text-xs"
                      >
                        Delete
                      </button>
                      <button
                        (click)="moveQuestion(question.id, 'up')"
                        [disabled]="i === 0"
                        class="text-gray-600 hover:text-gray-700 font-medium text-xs disabled:opacity-50"
                      >
                        ↑
                      </button>
                      <button
                        (click)="moveQuestion(question.id, 'down')"
                        [disabled]="i === (getDisplayQuestions().length - 1)"
                        class="text-gray-600 hover:text-gray-700 font-medium text-xs disabled:opacity-50"
                      >
                        ↓
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div *ngIf="getDisplayQuestions().length === 0" class="px-6 py-12 text-center">
            <p class="text-gray-600">No questions found. Add one to get started!</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Question Form Modal -->
    <app-question-form-modal
      [isOpen]="showQuestionForm"
      [editingQuestion]="selectedQuestion"
      (close)="closeQuestionForm()"
      (submit)="handleQuestionSubmit($event)"
    ></app-question-form-modal>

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
export class AdminManageQuestionsComponent implements OnInit {
  quiz: Quiz | null = null;
  quizId: string = "";
  viewMode: "list" | "table" = "list";

  showQuestionForm = false;
  selectedQuestion: Question | null = null;

  showSuccessToast = false;
  showErrorToast = false;
  successMessage = "";
  errorMessage = "";

  constructor(
    private quizService: QuizService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.quizId = params['quizId'];
      this.loadQuiz();
    });
  }

  loadQuiz(): void {
    this.quizService.getQuizById(this.quizId).subscribe((quiz) => {
      this.quiz = quiz || null;
    });
  }

  getTotalPoints(): number {
    return (this.quiz?.questions || []).reduce((sum, q) => sum + (q.points || 0), 0);
  }

  getDifficultyCount(difficulty: string): number {
    return (this.quiz?.questions || []).filter((q) => q.difficulty === difficulty).length;
  }

  getDisplayQuestions(): (Question | null)[] {
    return (this.quiz?.questions || []).filter((q) => q.question?.trim());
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

  openAddQuestionForm(): void {
    this.selectedQuestion = null;
    this.showQuestionForm = true;
  }

  editQuestion(question: Question): void {
    this.selectedQuestion = question;
    this.showQuestionForm = true;
  }

  closeQuestionForm(): void {
    this.showQuestionForm = false;
    this.selectedQuestion = null;
  }

  handleQuestionSubmit(question: Question): void {
    if (!this.quiz) return;

    if (!question.quizIds) {
      question.quizIds = [];
    }
    if (!question.quizIds.includes(this.quiz.id)) {
      question.quizIds.push(this.quiz.id);
    }

    if (this.selectedQuestion) {
      this.quizService
        .updateQuestion(this.quiz.id, question.id, question)
        .subscribe({
          next: () => {
            const index = this.quiz!.questions.findIndex((q) => q.id === question.id);
            if (index > -1) {
              this.quiz!.questions[index] = question;
            }
            this.showToast("Question updated successfully!", "success");
            this.closeQuestionForm();
          },
          error: () => {
            this.showToast("Failed to update question.", "error");
          },
        });
    } else {
      const { id, ...questionWithoutId } = question;
      this.quizService.addQuestion(this.quiz.id, questionWithoutId).subscribe({
        next: () => {
          this.loadQuiz();
          this.showToast("Question added successfully!", "success");
          this.closeQuestionForm();
        },
        error: () => {
          this.showToast("Failed to add question.", "error");
        },
      });
    }
  }

  deleteQuestion(questionId: string): void {
    if (!this.quiz) return;

    const question = this.quiz.questions.find((q) => q.id === questionId);
    if (
      confirm(`Are you sure you want to delete this question?\n\n"${question?.question}"`)
    ) {
      this.quizService.deleteQuestion(this.quiz.id, questionId).subscribe({
        next: () => {
          this.quiz!.questions = this.quiz!.questions.filter((q) => q.id !== questionId);
          this.showToast("Question deleted successfully!", "success");
        },
        error: () => {
          this.showToast("Failed to delete question.", "error");
        },
      });
    }
  }

  moveQuestion(questionId: string, direction: "up" | "down"): void {
    if (!this.quiz) return;

    this.quizService.moveQuestion(this.quiz.id, questionId, direction).subscribe({
      next: () => {
        const index = this.quiz!.questions.findIndex((q) => q.id === questionId);
        if (direction === "up" && index > 0) {
          const temp = this.quiz!.questions[index];
          this.quiz!.questions[index] = this.quiz!.questions[index - 1];
          this.quiz!.questions[index - 1] = temp;
        } else if (direction === "down" && index < this.quiz!.questions.length - 1) {
          const temp = this.quiz!.questions[index];
          this.quiz!.questions[index] = this.quiz!.questions[index + 1];
          this.quiz!.questions[index + 1] = temp;
        }
      },
    });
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
