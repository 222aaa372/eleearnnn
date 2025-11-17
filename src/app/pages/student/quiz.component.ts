import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Quiz, Question } from "../../models";

@Component({
  selector: "app-student-quiz",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Quiz Header -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">{{ quiz?.title }}</h1>
              <p class="text-gray-600 mt-1">{{ quiz?.description }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-600">Time Remaining</p>
              <p class="text-3xl font-bold text-blue-600">
                {{ timeRemaining }}
              </p>
            </div>
          </div>

          <!-- Quiz Info -->
          <div class="grid grid-cols-3 gap-4">
            <div class="text-center">
              <p class="text-sm text-gray-600">Questions</p>
              <p class="text-2xl font-bold text-gray-900">
                {{ quiz?.questions?.length ?? 0 }}
              </p>
            </div>
            <div class="text-center">
              <p class="text-sm text-gray-600">Passing Score</p>
              <p class="text-2xl font-bold text-gray-900">
                {{ quiz?.passingScore }}%
              </p>
            </div>
            <div class="text-center">
              <p class="text-sm text-gray-600">Attempts Remaining</p>
              <p class="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>
        </div>

        <!-- Questions -->
        <div class="space-y-6" *ngIf="!showResults">
          <div
            *ngFor="let question of quiz?.questions; let i = index"
            class="bg-white rounded-xl shadow-sm p-6"
          >
            <!-- Question -->
            <div class="mb-6">
              <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-3">
                Question {{ i + 1 }} of {{ quiz?.questions?.length ?? 0 }}
              </span>
              <h2 class="text-xl font-bold text-gray-900">
                {{ question.question }}
              </h2>
            </div>

            <!-- Options (for MCQ) -->
            <div
              *ngIf="
                question.type === 'single_choice' ||
                question.type === 'multiple_choice'
              "
              class="space-y-3 mb-6"
            >
              <div
                *ngFor="let option of question.options"
                class="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors cursor-pointer"
                [ngClass]="{
                  'border-blue-400 bg-blue-50': isOptionSelected(i, option.id),
                }"
              >
                <input
                  *ngIf="question.type === 'single_choice'"
                  type="radio"
                  [name]="'question-' + i"
                  [value]="option.id"
                  [(ngModel)]="answers[i]"
                  class="w-4 h-4 cursor-pointer"
                />
                <input
                  *ngIf="question.type === 'multiple_choice'"
                  type="checkbox"
                  [value]="option.id"
                  (change)="toggleMultipleAnswer(i, option.id)"
                  class="w-4 h-4 cursor-pointer"
                />
                <label class="flex-1 cursor-pointer">
                  {{ option.text }}
                </label>
              </div>
            </div>

            <!-- True/False -->
            <div *ngIf="question.type === 'true_false'" class="flex gap-4 mb-6">
              <label class="flex-1 flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors cursor-pointer"
                [ngClass]="{ 'border-blue-400 bg-blue-50': answers[i] === 'true' }">
                <input
                  type="radio"
                  [name]="'tf-' + i"
                  value="true"
                  [(ngModel)]="answers[i]"
                  class="w-4 h-4"
                />
                <span class="text-lg font-medium text-gray-900">True</span>
              </label>
              <label class="flex-1 flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors cursor-pointer"
                [ngClass]="{ 'border-blue-400 bg-blue-50': answers[i] === 'false' }">
                <input
                  type="radio"
                  [name]="'tf-' + i"
                  value="false"
                  [(ngModel)]="answers[i]"
                  class="w-4 h-4"
                />
                <span class="text-lg font-medium text-gray-900">False</span>
              </label>
            </div>

            <!-- Short Answer -->
            <div *ngIf="question.type === 'short_answer'" class="mb-6">
              <textarea
                [(ngModel)]="answers[i]"
                placeholder="Type your answer here..."
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="bg-white rounded-xl shadow-sm p-6 flex gap-3">
            <button
              class="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Save Draft
            </button>
            <button
              (click)="submitQuiz()"
              class="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Submit Quiz
            </button>
          </div>
        </div>

        <!-- Results -->
        <div *ngIf="showResults" class="bg-white rounded-xl shadow-sm p-8">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-2">Quiz Results</h2>
            <p class="text-gray-600">Your performance on this quiz</p>
          </div>

          <!-- Score Card -->
          <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8 text-center mb-8">
            <p class="text-gray-600 mb-2">Your Score</p>
            <div class="text-5xl font-bold text-blue-600 mb-2">{{ finalScore }}%</div>
            <div
              class="inline-block px-4 py-2 rounded-full font-medium"
              [ngClass]="
                finalScore >= (quiz?.passingScore || 70)
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              "
            >
              {{
                finalScore >= (quiz?.passingScore || 70)
                  ? "✓ Passed"
                  : "✗ Failed"
              }}
            </div>
            <p class="text-gray-600 mt-4">
              Passing score: {{ quiz?.passingScore }}%
            </p>
          </div>

          <!-- Results Details -->
          <div class="space-y-4 mb-8">
            <h3 class="font-bold text-gray-900 text-lg">Answer Review</h3>
            <div
              *ngFor="let question of quiz?.questions; let i = index"
              class="border border-gray-200 rounded-lg p-4"
              [ngClass]="{
                'bg-green-50 border-green-200': isAnswerCorrect(i),
                'bg-red-50 border-red-200': !isAnswerCorrect(i),
              }"
            >
              <div class="flex items-start gap-3">
                <span
                  class="text-xl font-bold mt-1"
                  [ngClass]="{
                    'text-green-600': isAnswerCorrect(i),
                    'text-red-600': !isAnswerCorrect(i),
                  }"
                >
                  {{ isAnswerCorrect(i) ? "✓" : "✗" }}
                </span>
                <div class="flex-1">
                  <p class="font-medium text-gray-900">{{ question.question }}</p>
                  <p class="text-sm text-gray-600 mt-1">
                    Your answer: {{ answers[i] }}
                  </p>
                  <p
                    *ngIf="!isAnswerCorrect(i)"
                    class="text-sm text-gray-600 mt-1"
                  >
                    Correct answer: {{ question.correctAnswer }}
                  </p>
                  <p *ngIf="question.explanation" class="text-sm text-gray-700 mt-2 bg-white/50 p-2 rounded">
                    {{ question.explanation }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-3">
            <button
              *ngIf="quiz?.allowRetake"
              class="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Retake Quiz
            </button>
            <button
              class="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back to Course
            </button>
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
export class StudentQuizComponent implements OnInit {
  quiz: Quiz | null = null;
  answers: Record<number, any> = {};
  multipleAnswers: Record<number, string[]> = {};
  showResults = false;
  finalScore = 0;
  timeRemaining = "30:00";

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get("id");
    this.loadQuiz();
    this.startTimer();
  }

  loadQuiz(): void {
    this.quiz = {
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
          type: "single_choice",
          question: "What does HTML stand for?",
          order: 1,
          options: [
            { id: "o1", text: "Hyper Text Markup Language", isCorrect: true },
            { id: "o2", text: "High Tech Markup Language", isCorrect: false },
            {
              id: "o3",
              text: "Home Tool Markup Language",
              isCorrect: false,
            },
          ],
          correctAnswer: "o1",
          explanation:
            "HTML stands for Hyper Text Markup Language. It is used to create web pages.",
        },
        {
          id: "q2",
          quizId: "1",
          type: "true_false",
          question: "CSS is used for styling HTML elements.",
          order: 2,
          correctAnswer: "true",
          explanation:
            "Correct! CSS (Cascading Style Sheets) is used to style HTML elements.",
        },
        {
          id: "q3",
          quizId: "1",
          type: "short_answer",
          question: "What is the purpose of the <head> tag?",
          order: 3,
          correctAnswer: "metadata",
          explanation:
            "The <head> tag contains metadata and information about the document.",
        },
      ],
      isPublished: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  startTimer(): void {
    if (!this.quiz?.duration) return;

    let secondsRemaining = this.quiz.duration * 60;
    const interval = setInterval(() => {
      secondsRemaining--;
      const minutes = Math.floor(secondsRemaining / 60);
      const seconds = secondsRemaining % 60;
      this.timeRemaining = `${minutes}:${seconds.toString().padStart(2, "0")}`;

      if (secondsRemaining <= 0) {
        clearInterval(interval);
        this.submitQuiz();
      }
    }, 1000);
  }

  toggleMultipleAnswer(questionIndex: number, optionId: string): void {
    if (!this.multipleAnswers[questionIndex]) {
      this.multipleAnswers[questionIndex] = [];
    }
    const index = this.multipleAnswers[questionIndex].indexOf(optionId);
    if (index > -1) {
      this.multipleAnswers[questionIndex].splice(index, 1);
    } else {
      this.multipleAnswers[questionIndex].push(optionId);
    }
  }

  isOptionSelected(questionIndex: number, optionId: string): boolean {
    if (this.quiz?.questions[questionIndex].type === "multiple_choice") {
      return this.multipleAnswers[questionIndex]?.includes(optionId) || false;
    }
    return this.answers[questionIndex] === optionId;
  }

  isAnswerCorrect(questionIndex: number): boolean {
    const question = this.quiz?.questions[questionIndex];
    if (!question) return false;

    if (question.type === "single_choice" || question.type === "true_false") {
      return this.answers[questionIndex] === question.correctAnswer;
    }

    if (question.type === "multiple_choice") {
      return JSON.stringify(this.multipleAnswers[questionIndex]) ===
        JSON.stringify(question.correctAnswer);
    }

    return false;
  }

  submitQuiz(): void {
    const totalQuestions = this.quiz?.questions.length || 0;
    let correctCount = 0;

    for (let i = 0; i < totalQuestions; i++) {
      if (this.isAnswerCorrect(i)) {
        correctCount++;
      }
    }

    this.finalScore = Math.round((correctCount / totalQuestions) * 100);
    this.showResults = true;
  }
}
