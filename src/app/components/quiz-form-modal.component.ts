import { Component, Input, Output, EventEmitter, OnInit, SimpleChanges, OnChanges } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Quiz, Question } from "../models";
import { CoursesService } from "../services/courses.service";
import { QuizService } from "../services/quiz.service";

@Component({
  selector: "app-quiz-form-modal",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">
            {{ editingQuiz ? "Edit Quiz" : "Add New Quiz" }}
          </h2>
          <button
            (click)="onClose()"
            class="text-gray-500 hover:text-gray-700 transition-colors"
            title="Close"
          >
            ✕
          </button>
        </div>

        <!-- Form -->
        <form (ngSubmit)="onSubmit()" class="px-6 py-6 space-y-6">
          <!-- Title -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Quiz Title <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              [(ngModel)]="formData.title"
              name="title"
              placeholder="Enter quiz title"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            />
            <span *ngIf="errors['title']" class="text-red-500 text-sm mt-1 block">
              {{ errors['title'] }}
            </span>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              [(ngModel)]="formData.description"
              name="description"
              placeholder="Enter quiz description"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
            ></textarea>
          </div>

          <!-- Course -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Associated Course
            </label>
            <select
              [(ngModel)]="formData.courseId"
              name="course"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            >
              <option value="">Select course (optional)</option>
              <option *ngFor="let course of courses" [value]="course.id">
                {{ course.title }}
              </option>
            </select>
          </div>

          <!-- Grid: Passing Score and Duration -->
          <div class="grid grid-cols-2 gap-4">
            <!-- Passing Score -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Passing Score (%) <span class="text-red-500">*</span>
              </label>
              <input
                type="number"
                [(ngModel)]="formData.passingScore"
                name="passingScore"
                min="0"
                max="100"
                placeholder="70"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
              <span *ngIf="errors['passingScore']" class="text-red-500 text-sm mt-1 block">
                {{ errors['passingScore'] }}
              </span>
            </div>

            <!-- Duration -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Duration (minutes)
              </label>
              <input
                type="number"
                [(ngModel)]="formData.duration"
                name="duration"
                min="0"
                placeholder="30"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          <!-- Checkboxes -->
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                [(ngModel)]="formData.shuffleQuestions"
                name="shuffleQuestions"
                id="shuffleQuestions"
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label for="shuffleQuestions" class="text-sm font-medium text-gray-700">
                Shuffle Questions
              </label>
            </div>

            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                [(ngModel)]="formData.allowRetake"
                name="allowRetake"
                id="allowRetake"
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label for="allowRetake" class="text-sm font-medium text-gray-700">
                Allow Retakes
              </label>
            </div>

            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                [(ngModel)]="formData.isPublished"
                name="isPublished"
                id="isPublished"
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label for="isPublished" class="text-sm font-medium text-gray-700">
                Publish this quiz
              </label>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-6 border-t border-gray-200">
            <button
              type="submit"
              class="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {{ editingQuiz ? "Update Quiz" : "Add Quiz" }}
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
export class QuizFormModalComponent implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() editingQuiz: Quiz | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<Partial<Quiz>>();

  courses: any[] = [];
  allAvailableQuestions: Question[] = [];
  formData: Partial<Quiz> = {
    title: "",
    description: "",
    passingScore: 70,
    shuffleQuestions: false,
    allowRetake: true,
    duration: 30,
    isPublished: false,
    questions: [],
  };
  errors: Record<string, string> = {};
  showQuestionsTab = false;
  selectedQuestionIds: Set<string> = new Set();

  constructor(
    private coursesService: CoursesService,
    private quizService: QuizService,
  ) {}

  ngOnInit(): void {
    this.loadCourses();
    this.loadAllQuestions();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue === true) {
      if (this.editingQuiz) {
        this.formData = { ...this.editingQuiz };
        this.selectedQuestionIds = new Set(
          this.editingQuiz.questions.map((q) => q.id),
        );
      } else {
        this.resetForm();
      }
      this.errors = {};
      this.showQuestionsTab = false;
    }
  }

  loadCourses(): void {
    this.coursesService.getCourses().subscribe((courses) => {
      this.courses = courses;
    });
  }

  loadAllQuestions(): void {
    this.quizService.getAllQuestions().subscribe((questions) => {
      this.allAvailableQuestions = questions;
    });
  }

  resetForm(): void {
    this.formData = {
      title: "",
      description: "",
      passingScore: 70,
      shuffleQuestions: false,
      allowRetake: true,
      duration: 30,
      isPublished: false,
      questions: [],
    };
    this.selectedQuestionIds = new Set();
    this.errors = {};
  }

  toggleQuestion(questionId: string): void {
    if (this.selectedQuestionIds.has(questionId)) {
      this.selectedQuestionIds.delete(questionId);
      this.formData.questions = (this.formData.questions || []).filter(
        (q) => q.id !== questionId,
      );
    } else {
      const question = this.allAvailableQuestions.find(
        (q) => q.id === questionId,
      );
      if (question) {
        this.selectedQuestionIds.add(questionId);
        this.formData.questions = [...(this.formData.questions || []), question];
      }
    }
  }

  isQuestionSelected(questionId: string): boolean {
    return this.selectedQuestionIds.has(questionId);
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }

  onSubmit(): void {
    this.errors = {};

    if (!this.formData.title?.trim()) {
      this.errors['title'] = "Title is required";
    }
    if (
      this.formData.passingScore === undefined ||
      this.formData.passingScore < 0 ||
      this.formData.passingScore > 100
    ) {
      this.errors['passingScore'] =
        "Passing score must be between 0 and 100";
    }

    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.submit.emit(this.formData);
    this.resetForm();
  }
}
