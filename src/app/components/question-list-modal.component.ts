import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Quiz, Question } from "../models";
import { QuizService } from "../services/quiz.service";
import { QuestionFormModalComponent } from "./question-form-modal.component";

@Component({
  selector: "app-question-list-modal",
  standalone: true,
  imports: [CommonModule, QuestionFormModalComponent],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-gray-900">
              Manage Questions: {{ quiz?.title }}
            </h2>
            <p class="text-sm text-gray-500 mt-1">{{ quiz?.questions?.length || 0 }} questions</p>
          </div>
          <button
            (click)="onClose()"
            class="text-gray-500 hover:text-gray-700 transition-colors text-2xl"
            title="Close"
          >
            ✕
          </button>
        </div>

        <!-- Content -->
        <div class="flex-1 overflow-y-auto">
          <!-- Add Question Button -->
          <div class="px-6 py-4 border-b border-gray-200">
            <button
              (click)="openAddQuestionForm()"
              class="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New Question
            </button>
          </div>

          <!-- Questions List -->
          <div class="px-6 py-4">
            <div *ngIf="getDisplayQuestions().length > 0; else noQuestions" class="space-y-3">
              <div
                *ngFor="let question of getDisplayQuestions(); let i = index"
                class="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors"
              >
                <!-- Question Header -->
                <div class="flex items-start gap-3 mb-2">
                  <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                      <span class="text-sm font-semibold text-gray-600">Q{{ i + 1 }}.</span>
                      <span class="text-sm font-medium text-gray-900">{{ question.question }}</span>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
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
                      <span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium">
                        {{ question.points }} pts
                      </span>
                      <span class="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded font-medium">
                        {{ getTypeLabel(question.type) }}
                      </span>
                      <span class="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium">
                        📚 {{ (question.quizIds || []).length }} quiz(zes)
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Actions -->
                <div class="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200">
                  <button
                    (click)="editQuestion(question)"
                    class="px-2 py-1 text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 rounded font-medium transition-colors"
                    title="Edit question"
                  >
                    ✎ Edit
                  </button>

                  <button
                    (click)="deleteQuestion(question.id)"
                    class="px-2 py-1 text-xs bg-red-100 text-red-700 hover:bg-red-200 rounded font-medium transition-colors"
                    title="Delete question"
                  >
                    🗑 Delete
                  </button>

                  <div class="flex-1"></div>

                  <button
                    (click)="moveQuestion(question.id, 'up')"
                    [disabled]="i === 0"
                    class="px-2 py-1 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300 rounded font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Move up"
                  >
                    ↑
                  </button>

                  <button
                    (click)="moveQuestion(question.id, 'down')"
                    [disabled]="i === (getDisplayQuestions().length - 1)"
                    class="px-2 py-1 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300 rounded font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Move down"
                  >
                    ↓
                  </button>
                </div>
              </div>
            </div>

            <ng-template #noQuestions>
              <div class="text-center py-8">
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
                <h3 class="mt-2 text-sm font-medium text-gray-900">No questions yet</h3>
                <p class="mt-1 text-sm text-gray-600">Add your first question to get started</p>
              </div>
            </ng-template>
          </div>
        </div>

        <!-- Footer -->
        <div class="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex gap-3">
          <a
            [href]="'/admin/quizzes/' + quiz?.id + '/questions'"
            class="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors text-center"
          >
            📄 View Full Page
          </a>
          <button
            (click)="onClose()"
            class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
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
  `,
})
export class QuestionListModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() quiz: Quiz | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() questionAdded = new EventEmitter<Question>();
  @Output() questionUpdated = new EventEmitter<Question>();
  @Output() questionDeleted = new EventEmitter<string>();

  showQuestionForm = false;
  selectedQuestion: Question | null = null;

  constructor(private quizService: QuizService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue === true) {
      this.showQuestionForm = false;
      this.selectedQuestion = null;
    }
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

  getDisplayQuestions(): Question[] {
    return (this.quiz?.questions || []).filter((q) => q.question?.trim());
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
        .subscribe(() => {
          const index = this.quiz!.questions.findIndex((q) => q.id === question.id);
          if (index > -1) {
            this.quiz!.questions[index] = question;
          }
          this.questionUpdated.emit(question);
          this.closeQuestionForm();
        });
    } else {
      const { id, ...questionWithoutId } = question;
      this.quizService.addQuestion(this.quiz.id, questionWithoutId).subscribe(() => {
        const quiz = this.quiz;
        if (quiz) {
          this.quiz = null;
          setTimeout(() => {
            this.quiz = quiz;
          }, 0);
        }
        this.closeQuestionForm();
      });
    }
  }

  deleteQuestion(questionId: string): void {
    if (!this.quiz) return;

    const question = this.quiz.questions.find((q) => q.id === questionId);
    if (
      confirm(`Are you sure you want to delete this question? "${question?.question}"`)
    ) {
      this.quizService.deleteQuestion(this.quiz.id, questionId).subscribe(() => {
        this.quiz!.questions = this.quiz!.questions.filter(
          (q) => q.id !== questionId,
        );
        this.questionDeleted.emit(questionId);
      });
    }
  }

  moveQuestion(questionId: string, direction: "up" | "down"): void {
    if (!this.quiz) return;

    this.quizService.moveQuestion(this.quiz.id, questionId, direction).subscribe(() => {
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
    });
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }
}
