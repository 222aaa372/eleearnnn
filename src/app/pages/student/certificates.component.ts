import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-student-certificates",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
          My Certificates 🏆
        </h1>
        <p class="text-gray-600 mt-2">
          Download and share your course completion certificates
        </p>

        <!-- Certificates Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <!-- Certificate Card 1 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
            <!-- Certificate Preview -->
            <div
              class="h-40 bg-gradient-to-br from-yellow-100 via-yellow-50 to-orange-100 relative flex items-center justify-center border-b-4 border-yellow-400"
            >
              <div class="text-center">
                <div class="text-3xl mb-2">📜</div>
                <p class="text-sm font-semibold text-yellow-800">Certificate</p>
              </div>
            </div>

            <!-- Certificate Info -->
            <div class="p-6">
              <h3 class="font-bold text-gray-900 text-lg mb-2">
                Web Development Fundamentals
              </h3>
              <p class="text-sm text-gray-600 mb-4">
                Successfully completed on January 20, 2024
              </p>

              <div class="space-y-2 text-sm text-gray-600 mb-6">
                <p><strong>Grade:</strong> 92%</p>
                <p><strong>Certificate ID:</strong> WEB-2024-001234</p>
              </div>

              <div class="flex gap-2">
                <button
                  class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                  Download
                </button>
                <button
                  class="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
                >
                  Share
                </button>
              </div>
            </div>
          </div>

          <!-- Certificate Card 2 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
            <!-- Certificate Preview -->
            <div
              class="h-40 bg-gradient-to-br from-green-100 via-green-50 to-emerald-100 relative flex items-center justify-center border-b-4 border-green-400"
            >
              <div class="text-center">
                <div class="text-3xl mb-2">📜</div>
                <p class="text-sm font-semibold text-green-800">Certificate</p>
              </div>
            </div>

            <!-- Certificate Info -->
            <div class="p-6">
              <h3 class="font-bold text-gray-900 text-lg mb-2">
                React Advanced Patterns
              </h3>
              <p class="text-sm text-gray-600 mb-4">
                Successfully completed on December 15, 2023
              </p>

              <div class="space-y-2 text-sm text-gray-600 mb-6">
                <p><strong>Grade:</strong> 95%</p>
                <p><strong>Certificate ID:</strong> REACT-2023-005678</p>
              </div>

              <div class="flex gap-2">
                <button
                  class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                  Download
                </button>
                <button
                  class="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
                >
                  Share
                </button>
              </div>
            </div>
          </div>

          <!-- Certificate Card 3 -->
          <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
            <!-- Certificate Preview -->
            <div
              class="h-40 bg-gradient-to-br from-purple-100 via-purple-50 to-pink-100 relative flex items-center justify-center border-b-4 border-purple-400"
            >
              <div class="text-center">
                <div class="text-3xl mb-2">📜</div>
                <p class="text-sm font-semibold text-purple-800">Certificate</p>
              </div>
            </div>

            <!-- Certificate Info -->
            <div class="p-6">
              <h3 class="font-bold text-gray-900 text-lg mb-2">
                Digital Marketing Essentials
              </h3>
              <p class="text-sm text-gray-600 mb-4">
                Successfully completed on November 10, 2023
              </p>

              <div class="space-y-2 text-sm text-gray-600 mb-6">
                <p><strong>Grade:</strong> 88%</p>
                <p><strong>Certificate ID:</strong> MARK-2023-009012</p>
              </div>

              <div class="flex gap-2">
                <button
                  class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                  Download
                </button>
                <button
                  class="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm"
                >
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div
          class="bg-white rounded-xl shadow-sm p-12 text-center"
          *ngIf="false"
        >
          <p class="text-gray-600 text-lg">
            No certificates yet. Complete courses to earn certificates!
          </p>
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
export class StudentCertificatesComponent implements OnInit {
  ngOnInit(): void {}
}
