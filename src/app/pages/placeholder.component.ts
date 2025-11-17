import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-placeholder",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-12">
      <div class="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full mb-6"
        >
          <svg
            class="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
            ></path>
          </svg>
        </div>

        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          {{ pageTitle || "Coming Soon" }}
        </h1>
        <p class="text-xl text-gray-600 mb-8">This page is coming soon!</p>

        <div class="bg-white rounded-xl shadow-sm p-8 mb-8">
          <p class="text-gray-700 mb-6">
            This is a placeholder page for the {{ pageTitle }} feature. The core
            infrastructure is ready, and you can continue building this page by
            clicking the link below.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              routerLink="/"
              class="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
            >
              ← Back Home
            </a>
            <a
              routerLink="/student/dashboard"
              class="inline-flex items-center justify-center px-6 py-3 border border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Student Dashboard
            </a>
            <a
              routerLink="/admin/dashboard"
              class="inline-flex items-center justify-center px-6 py-3 border border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Admin Dashboard
            </a>
          </div>
        </div>

        <div class="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 class="font-bold text-gray-900 mb-2">Need to build this page?</h3>
          <p class="text-gray-600 mb-4">
            Continue prompting to fill in the content for this page. The system
            is ready to support:
          </p>
          <ul class="text-left text-gray-600 space-y-2 max-w-md mx-auto">
            <li class="flex items-center gap-2">
              <span class="text-blue-600 font-bold">✓</span>
              <span>Dynamic routing and navigation</span>
            </li>
            <li class="flex items-center gap-2">
              <span class="text-blue-600 font-bold">✓</span>
              <span>Authentication and authorization</span>
            </li>
            <li class="flex items-center gap-2">
              <span class="text-blue-600 font-bold">✓</span>
              <span>Responsive design with TailwindCSS</span>
            </li>
            <li class="flex items-center gap-2">
              <span class="text-blue-600 font-bold">✓</span>
              <span>Data models and services</span>
            </li>
          </ul>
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
export class PlaceholderComponent {
  @Input() pageTitle = "Placeholder Page";
}
