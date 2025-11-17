import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { catchError } from "rxjs/operators";

/**
 * Generic Data Service for API calls
 * 
 * This service provides a centralized way to make HTTP requests to the backend API.
 * To connect to a real backend:
 * 
 * 1. Set the API_URL to your backend URL (e.g., http://localhost:3000/api or https://api.yourdomain.com)
 * 2. Update the endpoints to match your backend routes
 * 3. The service will automatically handle common HTTP methods (GET, POST, PUT, DELETE)
 * 
 * Example usage:
 * ```
 * this.dataService.get('courses').subscribe(courses => {
 *   console.log(courses);
 * });
 * ```
 */

@Injectable({
  providedIn: "root",
})
export class DataService {
  // Update this to your backend API URL
  private apiUrl = "http://localhost:3000/api"; // Change to your backend URL

  // Feature endpoints
  private endpoints = {
    // Auth
    login: "/auth/login",
    signup: "/auth/signup",
    logout: "/auth/logout",

    // Users
    users: "/users",
    user: "/users/:id",
    userRoles: "/users/:id/roles",

    // Courses
    courses: "/courses",
    course: "/courses/:id",
    courseModules: "/courses/:id/modules",

    // Modules
    modules: "/modules",
    module: "/modules/:id",
    moduleLessons: "/modules/:id/lessons",

    // Lessons
    lessons: "/lessons",
    lesson: "/lessons/:id",

    // Quizzes
    quizzes: "/quizzes",
    quiz: "/quizzes/:id",
    quizQuestions: "/quizzes/:id/questions",

    // Questions
    questions: "/questions",
    question: "/questions/:id",

    // Categories
    categories: "/categories",
    category: "/categories/:id",

    // Enrollments
    enrollments: "/enrollments",
    enrollment: "/enrollments/:id",
    userEnrollments: "/users/:id/enrollments",

    // Certificates
    certificates: "/certificates",
    certificate: "/certificates/:id",
    certificateTemplates: "/certificates/templates",

    // Notifications
    notifications: "/notifications",
    notification: "/notifications/:id",

    // Analytics
    analytics: "/analytics",
    dashboardStats: "/analytics/dashboard",
  };

  constructor(private http: HttpClient) {}

  /**
   * Generic GET request
   * @param endpoint The API endpoint
   * @param params Optional query parameters
   */
  get<T>(endpoint: string, params?: any): Observable<T> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach((key) => {
        httpParams = httpParams.set(key, params[key]);
      });
    }
    return this.http
      .get<T>(`${this.apiUrl}${endpoint}`, { params: httpParams })
      .pipe(
        catchError((error) => {
          console.error(`GET ${endpoint} error:`, error);
          throw error;
        }),
      );
  }

  /**
   * Generic POST request
   * @param endpoint The API endpoint
   * @param data The request payload
   */
  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}${endpoint}`, data).pipe(
      catchError((error) => {
        console.error(`POST ${endpoint} error:`, error);
        throw error;
      }),
    );
  }

  /**
   * Generic PUT request
   * @param endpoint The API endpoint
   * @param data The request payload
   */
  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}${endpoint}`, data).pipe(
      catchError((error) => {
        console.error(`PUT ${endpoint} error:`, error);
        throw error;
      }),
    );
  }

  /**
   * Generic DELETE request
   * @param endpoint The API endpoint
   */
  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}${endpoint}`).pipe(
      catchError((error) => {
        console.error(`DELETE ${endpoint} error:`, error);
        throw error;
      }),
    );
  }

  /**
   * Helper method to replace path parameters
   * @param endpoint The endpoint with :param placeholders
   * @param params Object with param values
   */
  private replaceParams(endpoint: string, params: any): string {
    let url = endpoint;
    if (params) {
      Object.keys(params).forEach((key) => {
        url = url.replace(`:${key}`, params[key]);
      });
    }
    return url;
  }

  // Specific API methods for common operations

  // Users
  getUsers(): Observable<any> {
    return this.get(this.endpoints.users);
  }

  getUser(id: string): Observable<any> {
    return this.get(this.replaceParams(this.endpoints.user, { id }));
  }

  createUser(userData: any): Observable<any> {
    return this.post(this.endpoints.users, userData);
  }

  updateUser(id: string, userData: any): Observable<any> {
    return this.put(this.replaceParams(this.endpoints.user, { id }), userData);
  }

  deleteUser(id: string): Observable<any> {
    return this.delete(this.replaceParams(this.endpoints.user, { id }));
  }

  // Courses
  getCourses(filters?: any): Observable<any> {
    return this.get(this.endpoints.courses, filters);
  }

  getCourse(id: string): Observable<any> {
    return this.get(this.replaceParams(this.endpoints.course, { id }));
  }

  createCourse(courseData: any): Observable<any> {
    return this.post(this.endpoints.courses, courseData);
  }

  updateCourse(id: string, courseData: any): Observable<any> {
    return this.put(
      this.replaceParams(this.endpoints.course, { id }),
      courseData,
    );
  }

  deleteCourse(id: string): Observable<any> {
    return this.delete(this.replaceParams(this.endpoints.course, { id }));
  }

  // Modules
  getModules(): Observable<any> {
    return this.get(this.endpoints.modules);
  }

  getModule(id: string): Observable<any> {
    return this.get(this.replaceParams(this.endpoints.module, { id }));
  }

  createModule(moduleData: any): Observable<any> {
    return this.post(this.endpoints.modules, moduleData);
  }

  updateModule(id: string, moduleData: any): Observable<any> {
    return this.put(
      this.replaceParams(this.endpoints.module, { id }),
      moduleData,
    );
  }

  deleteModule(id: string): Observable<any> {
    return this.delete(this.replaceParams(this.endpoints.module, { id }));
  }

  // Quizzes
  getQuizzes(): Observable<any> {
    return this.get(this.endpoints.quizzes);
  }

  getQuiz(id: string): Observable<any> {
    return this.get(this.replaceParams(this.endpoints.quiz, { id }));
  }

  createQuiz(quizData: any): Observable<any> {
    return this.post(this.endpoints.quizzes, quizData);
  }

  updateQuiz(id: string, quizData: any): Observable<any> {
    return this.put(
      this.replaceParams(this.endpoints.quiz, { id }),
      quizData,
    );
  }

  deleteQuiz(id: string): Observable<any> {
    return this.delete(this.replaceParams(this.endpoints.quiz, { id }));
  }

  // Categories
  getCategories(): Observable<any> {
    return this.get(this.endpoints.categories);
  }

  getCategory(id: string): Observable<any> {
    return this.get(this.replaceParams(this.endpoints.category, { id }));
  }

  createCategory(categoryData: any): Observable<any> {
    return this.post(this.endpoints.categories, categoryData);
  }

  updateCategory(id: string, categoryData: any): Observable<any> {
    return this.put(
      this.replaceParams(this.endpoints.category, { id }),
      categoryData,
    );
  }

  deleteCategory(id: string): Observable<any> {
    return this.delete(this.replaceParams(this.endpoints.category, { id }));
  }

  // Enrollments
  getEnrollments(userId?: string): Observable<any> {
    if (userId) {
      return this.get(
        this.replaceParams(this.endpoints.userEnrollments, { id: userId }),
      );
    }
    return this.get(this.endpoints.enrollments);
  }

  createEnrollment(enrollmentData: any): Observable<any> {
    return this.post(this.endpoints.enrollments, enrollmentData);
  }

  updateEnrollment(id: string, enrollmentData: any): Observable<any> {
    return this.put(
      this.replaceParams(this.endpoints.enrollment, { id }),
      enrollmentData,
    );
  }

  deleteEnrollment(id: string): Observable<any> {
    return this.delete(this.replaceParams(this.endpoints.enrollment, { id }));
  }

  // Certificates
  getCertificates(): Observable<any> {
    return this.get(this.endpoints.certificates);
  }

  getCertificate(id: string): Observable<any> {
    return this.get(this.replaceParams(this.endpoints.certificate, { id }));
  }

  createCertificate(certificateData: any): Observable<any> {
    return this.post(this.endpoints.certificates, certificateData);
  }

  // Notifications
  getNotifications(): Observable<any> {
    return this.get(this.endpoints.notifications);
  }

  sendNotification(notificationData: any): Observable<any> {
    return this.post(this.endpoints.notifications, notificationData);
  }

  // Analytics
  getDashboardStats(): Observable<any> {
    return this.get(this.endpoints.dashboardStats);
  }

  getAnalytics(type: string): Observable<any> {
    return this.get(`${this.endpoints.analytics}/${type}`);
  }

  /**
   * Configuration guide for backend integration
   */
  getBackendIntegrationGuide(): string {
    return `
## Backend Integration Guide

To connect this LMS frontend to your backend API:

### 1. Set the API URL
Update the \`apiUrl\` property in \`src/app/services/data.service.ts\`:
\`\`\`typescript
private apiUrl = "http://your-backend-url.com/api";
\`\`\`

### 2. Expected Backend Endpoints
Your backend should provide these endpoints:

#### Authentication
- POST /api/auth/login - User login
- POST /api/auth/signup - User registration

#### Courses
- GET /api/courses - List all courses
- GET /api/courses/:id - Get course details
- POST /api/courses - Create course
- PUT /api/courses/:id - Update course
- DELETE /api/courses/:id - Delete course

#### Users
- GET /api/users - List all users
- GET /api/users/:id - Get user details
- POST /api/users - Create user
- PUT /api/users/:id - Update user
- DELETE /api/users/:id - Delete user

#### Quizzes
- GET /api/quizzes - List quizzes
- GET /api/quizzes/:id - Get quiz details
- POST /api/quizzes - Create quiz
- PUT /api/quizzes/:id - Update quiz

#### Enrollments
- GET /api/enrollments - List enrollments
- POST /api/enrollments - Enroll student
- DELETE /api/enrollments/:id - Unenroll student

#### And more... (see DataService for full list)

### 3. Update Services
Update your services (like AuthService, etc) to use the DataService:
\`\`\`typescript
constructor(private dataService: DataService) {}

getUserData() {
  return this.dataService.getUsers();
}
\`\`\`

### 4. Add HttpClientModule
Ensure HttpClientModule is imported in app.config.ts:
\`\`\`typescript
import { HttpClientModule } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    HttpClientModule,  // Add this
  ],
};
\`\`\`

### 5. Test Your Connection
Start with a simple test in your component:
\`\`\`typescript
this.dataService.get('/courses').subscribe(
  (data) => console.log('Success:', data),
  (error) => console.error('Error:', error)
);
\`\`\`

### Recommended Backend Stack
- Node.js/Express.js
- Python/Django or FastAPI
- .NET/ASP.NET
- Java/Spring Boot
- Any REST API framework

### Sample Response Format
\`\`\`json
{
  "success": true,
  "data": { /* actual data */ },
  "message": "Operation successful"
}
\`\`\`

### Authentication
For JWT authentication:
1. Store token after login
2. Add Authorization header to requests
3. Update DataService to include token in headers
    `;
  }
}
