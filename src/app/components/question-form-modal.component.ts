import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {
  Question,
  QuestionType,
  QuestionDifficulty,
  Option,
  Quiz,
} from "../models";
import { QuizService } from "../services/quiz.service";

@Component({
  selector: "app-question-form-modal",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[95vh] overflow-y-auto"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div
          class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"
        >
          <h2 class="text-xl font-bold text-gray-900">
            {{ editingQuestion ? "Edit Question" : "Add New Question" }}
          </h2>
          <button
            (click)="onClose()"
            class="text-gray-500 hover:text-gray-700 transition-colors text-2xl"
            title="Close"
          >
            ✕
          </button>
        </div>

        <!-- Form -->
        <form (ngSubmit)="onSubmit()" class="px-6 py-6 space-y-6">
          <!-- Question Text -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Question Text <span class="text-red-500">*</span>
            </label>
            <textarea
              [(ngModel)]="formData.question"
              name="question"
              placeholder="Enter the question text"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              required
            ></textarea>
            <span
              *ngIf="errors['question']"
              class="text-red-500 text-sm mt-1 block"
            >
              {{ errors["question"] }}
            </span>
          </div>

          <!-- Question Type -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Question Type <span class="text-red-500">*</span>
            </label>
            <select
              [(ngModel)]="formData.type"
              name="type"
              (change)="onTypeChange()"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            >
              <option value="single_choice">
                Single Choice (One correct answer)
              </option>
              <option value="multiple_choice">
                Multiple Choice (Multiple correct answers)
              </option>
              <option value="true_false">True/False</option>
              <option value="short_answer">Short Answer/Essay</option>
            </select>
          </div>

          <!-- Options (for single_choice, multiple_choice, true_false) -->
          <div *ngIf="formData.type !== 'short_answer'">
            <div class="flex items-center justify-between mb-3">
              <label class="block text-sm font-medium text-gray-700">
                Options <span class="text-red-500">*</span>
              </label>
              <button
                *ngIf="
                  formData.type === 'single_choice' ||
                  formData.type === 'multiple_choice'
                "
                type="button"
                (click)="addOption()"
                class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
              >
                + Add Option
              </button>
            </div>

            <div class="space-y-3">
              <div
                *ngFor="let option of formData.options; let i = index"
                class="flex gap-3 items-start bg-gray-50 p-4 rounded-lg"
              >
                <div class="flex-1">
                  <input
                    type="text"
                    [(ngModel)]="option.text"
                    [name]="'option_' + i"
                    placeholder="Enter option text"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                <div class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    [(ngModel)]="option.isCorrect"
                    [name]="'correct_' + i"
                    class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span class="text-sm text-gray-600">Correct</span>
                </div>

                <button
                  *ngIf="formData.options!.length > 2"
                  type="button"
                  (click)="removeOption(i)"
                  class="px-2 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                  title="Remove option"
                >
                  ✕
                </button>
              </div>
            </div>

            <span
              *ngIf="errors['options']"
              class="text-red-500 text-sm mt-2 block"
            >
              {{ errors["options"] }}
            </span>
          </div>

          <!-- Correct Answer (for short_answer and true_false) -->
          <div
            *ngIf="
              formData.type === 'short_answer' || formData.type === 'true_false'
            "
          >
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{
                formData.type === "true_false"
                  ? "Correct Answer"
                  : "Correct Answer(s)"
              }}
              <span class="text-red-500">*</span>
            </label>
            <div *ngIf="formData.type === 'true_false'" class="flex gap-4">
              <div class="flex items-center gap-2">
                <input
                  type="radio"
                  [(ngModel)]="formData.correctAnswer"
                  name="answer"
                  value="true"
                  class="w-4 h-4 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500"
                />
                <label class="text-sm font-medium text-gray-700">True</label>
              </div>
              <div class="flex items-center gap-2">
                <input
                  type="radio"
                  [(ngModel)]="formData.correctAnswer"
                  name="answer"
                  value="false"
                  class="w-4 h-4 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500"
                />
                <label class="text-sm font-medium text-gray-700">False</label>
              </div>
            </div>
            <textarea
              *ngIf="formData.type === 'short_answer'"
              [(ngModel)]="formData.correctAnswer"
              name="correctAnswer"
              placeholder="Enter the expected answer(s) or answer key"
              rows="2"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              required
            ></textarea>
            <span
              *ngIf="errors['correctAnswer']"
              class="text-red-500 text-sm mt-1 block"
            >
              {{ errors["correctAnswer"] }}
            </span>
          </div>

          <!-- Explanation & Hint -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Explanation
              </label>
              <textarea
                [(ngModel)]="formData.explanation"
                name="explanation"
                placeholder="Provide explanation for the correct answer"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Hint
              </label>
              <textarea
                [(ngModel)]="formData.hint"
                name="hint"
                placeholder="Provide a hint to help answer the question"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              ></textarea>
            </div>
          </div>

          <!-- Difficulty & Points -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Difficulty Level <span class="text-red-500">*</span>
              </label>
              <select
                [(ngModel)]="formData.difficulty"
                name="difficulty"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Select difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              <span
                *ngIf="errors['difficulty']"
                class="text-red-500 text-sm mt-1 block"
              >
                {{ errors["difficulty"] }}
              </span>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Points/Weight <span class="text-red-500">*</span>
              </label>
              <input
                type="number"
                [(ngModel)]="formData.points"
                name="points"
                min="0.5"
                step="0.5"
                placeholder="1"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
              <span
                *ngIf="errors['points']"
                class="text-red-500 text-sm mt-1 block"
              >
                {{ errors["points"] }}
              </span>
            </div>
          </div>

          <!-- Related Quizzes -->
          <div
            *ngIf="editingQuestion && relatedQuizzes.length > 0"
            class="bg-blue-50 rounded-lg p-4"
          >
            <label class="block text-sm font-medium text-gray-700 mb-3">
              📚 Used in Quizzes
            </label>
            <div class="space-y-2">
              <div
                *ngFor="let quiz of relatedQuizzes"
                class="flex items-center gap-2 bg-white rounded px-3 py-2"
              >
                <span class="text-blue-600">✓</span>
                <span class="text-sm font-medium text-gray-900">{{
                  quiz.title
                }}</span>
              </div>
            </div>
            <p class="text-xs text-gray-600 mt-2">
              This question is used in {{ relatedQuizzes.length }} quiz(zes)
            </p>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-6 border-t border-gray-200">
            <button
              type="submit"
              class="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {{ editingQuestion ? "Update Question" : "Add Question" }}
            </button>
            <button
              type="button"
              (click)="onClose()"
              class="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class QuestionFormModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() editingQuestion: Question | null = null;
  @Input() globalMode = false;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<Question>();

  formData: Partial<Question> = {
    type: "single_choice",
    question: "",
    options: [
      { id: "1", text: "", isCorrect: true },
      { id: "2", text: "", isCorrect: false },
    ],
    correctAnswer: undefined,
    explanation: "",
    hint: "",
    difficulty: "easy",
    points: 1,
  };
  errors: Record<string, string> = {};
  relatedQuizzes: Quiz[] = [];

  constructor(private quizService: QuizService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["isOpen"]?.currentValue === true) {
      if (this.editingQuestion) {
        this.formData = { ...this.editingQuestion };
        if (!this.formData.options) {
          this.formData.options = [];
        }
        this.loadRelatedQuizzes();
      } else {
        this.resetForm();
        this.relatedQuizzes = [];
      }
      this.errors = {};
    }
  }

  loadRelatedQuizzes(): void {
    if (!this.editingQuestion || !this.editingQuestion.quizIds) {
      this.relatedQuizzes = [];
      return;
    }

    this.quizService.getQuizzes().subscribe((quizzes) => {
      this.relatedQuizzes = quizzes.filter((quiz) =>
        this.editingQuestion?.quizIds?.includes(quiz.id),
      );
    });
  }

  resetForm(): void {
    this.formData = {
      type: "single_choice",
      question: "",
      options: [
        { id: "1", text: "", isCorrect: true },
        { id: "2", text: "", isCorrect: false },
      ],
      correctAnswer: undefined,
      explanation: "",
      hint: "",
      difficulty: "easy",
      points: 1,
    };
    this.errors = {};
  }

  onTypeChange(): void {
    if (this.formData.type === "true_false") {
      this.formData.options = [
        { id: "1", text: "True", isCorrect: true },
        { id: "2", text: "False", isCorrect: false },
      ];
      this.formData.correctAnswer = "true";
    } else if (this.formData.type === "short_answer") {
      this.formData.options = undefined;
      this.formData.correctAnswer = "";
    } else {
      if (!this.formData.options || this.formData.options.length === 0) {
        this.formData.options = [
          { id: "1", text: "", isCorrect: true },
          { id: "2", text: "", isCorrect: false },
        ];
      }
      this.formData.correctAnswer = undefined;
    }
  }

  addOption(): void {
    if (!this.formData.options) {
      this.formData.options = [];
    }
    const newId = (
      Math.max(...this.formData.options.map((o) => parseInt(o.id))) + 1
    ).toString();
    this.formData.options.push({ id: newId, text: "", isCorrect: false });
  }

  removeOption(index: number): void {
    if (this.formData.options && this.formData.options.length > 2) {
      this.formData.options.splice(index, 1);
    }
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }

  onSubmit(): void {
    this.errors = {};

    if (!this.formData.question?.trim()) {
      this.errors["question"] = "Question text is required";
    }

    if (!this.formData.difficulty) {
      this.errors["difficulty"] = "Difficulty level is required";
    }

    if (!this.formData.points || this.formData.points <= 0) {
      this.errors["points"] = "Points must be greater than 0";
    }

    if (
      this.formData.type === "single_choice" ||
      this.formData.type === "multiple_choice"
    ) {
      if (!this.formData.options || this.formData.options.length < 2) {
        this.errors["options"] = "At least 2 options are required";
      }

      const hasEmptyOptions = this.formData.options?.some(
        (o) => !o.text?.trim(),
      );
      if (hasEmptyOptions) {
        this.errors["options"] = "All option texts must be filled";
      }

      const hasCorrectAnswer = this.formData.options?.some((o) => o.isCorrect);
      if (!hasCorrectAnswer) {
        this.errors["options"] =
          "At least one option must be marked as correct";
      }
    } else if (this.formData.type === "true_false") {
      if (!this.formData.correctAnswer) {
        this.errors["correctAnswer"] = "Please select the correct answer";
      }
    } else if (this.formData.type === "short_answer") {
      if (!this.formData.correctAnswer?.toString().trim()) {
        this.errors["correctAnswer"] = "Correct answer is required";
      }
    }

    if (Object.keys(this.errors).length > 0) {
      return;
    }

    const questionToSubmit: Question = {
      id: this.editingQuestion?.id || Date.now().toString(),
      quizIds: this.editingQuestion?.quizIds,
      type: this.formData.type as QuestionType,
      question: this.formData.question!,
      options: this.formData.options,
      correctAnswer: this.formData.correctAnswer,
      explanation: this.formData.explanation,
      hint: this.formData.hint,
      difficulty: this.formData.difficulty as QuestionDifficulty,
      points: this.formData.points || 1,
      order: this.editingQuestion?.order || 1,
    };

    this.submit.emit(questionToSubmit);
    this.resetForm();
  }
}
