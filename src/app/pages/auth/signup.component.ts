import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-signup",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div
      class="min-h-[calc(100vh-200px)] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4"
    >
      <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl shadow-xl p-8">
          <div class="text-center mb-8">
            <div
              class="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold text-lg mx-auto mb-4"
            >
              L
            </div>
            <h1 class="text-3xl font-bold text-gray-900">Create Account</h1>
            <p class="text-gray-600 mt-2">
              Join us and start your learning journey
            </p>
          </div>

          <form (ngSubmit)="signup()" class="space-y-5">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >First Name</label
              >
              <input
                type="text"
                [(ngModel)]="firstName"
                name="firstName"
                placeholder="John"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Last Name</label
              >
              <input
                type="text"
                [(ngModel)]="lastName"
                name="lastName"
                placeholder="Doe"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Email Address</label
              >
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                placeholder="you@example.com"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Password</label
              >
              <input
                type="password"
                [(ngModel)]="password"
                name="password"
                placeholder="••••••••"
                required
                minlength="8"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p class="text-xs text-gray-500 mt-1">At least 8 characters</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Confirm Password</label
              >
              <input
                type="password"
                [(ngModel)]="confirmPassword"
                name="confirmPassword"
                placeholder="••••••••"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <label class="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                [(ngModel)]="agreeToTerms"
                name="agreeToTerms"
                class="w-4 h-4 border border-gray-300 rounded focus:ring-blue-500 mt-1"
                required
              />
              <span class="text-sm text-gray-600"
                >I agree to the Terms of Service and Privacy Policy</span
              >
            </label>

            <div *ngIf="errorMessage" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              [disabled]="isLoading"
              class="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span *ngIf="!isLoading">Create Account</span>
              <span *ngIf="isLoading">Creating Account...</span>
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-gray-600">
              Already have an account?
              <a
                routerLink="/login"
                class="text-blue-600 hover:text-blue-700 font-bold transition-colors"
                >Sign in here</a
              >
            </p>
          </div>
        </div>

        <div class="text-center mt-6 text-gray-600 text-sm">
          <a
            routerLink="/"
            class="hover:text-gray-900 font-medium transition-colors"
            >← Back to Home</a
          >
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
export class SignupComponent {
  firstName = "";
  lastName = "";
  email = "";
  password = "";
  confirmPassword = "";
  agreeToTerms = false;
  isLoading = false;
  errorMessage = "";

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  signup(): void {
    this.errorMessage = "";

    if (!this.firstName || !this.lastName || !this.email || !this.password) {
      this.errorMessage = "Please fill in all fields";
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage = "Password must be at least 8 characters";
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = "Passwords do not match";
      return;
    }

    if (!this.agreeToTerms) {
      this.errorMessage = "You must agree to the Terms of Service";
      return;
    }

    this.isLoading = true;

    this.authService
      .signup(this.email, this.password, this.firstName, this.lastName)
      .subscribe({
        next: () => {
          this.router.navigate(["/student/dashboard"]);
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = "Failed to create account. Please try again.";
        },
      });
  }
}
