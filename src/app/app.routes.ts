import { Routes } from "@angular/router";
import { MainLayoutComponent } from "./components/layout/main-layout.component";
import { HomeComponent } from "./pages/home.component";
import { LoginComponent } from "./pages/auth/login.component";
import { SignupComponent } from "./pages/auth/signup.component";
import { StudentDashboardComponent } from "./pages/student/dashboard.component";
import { AdminDashboardComponent } from "./pages/admin/dashboard.component";
import { PlaceholderComponent } from "./pages/placeholder.component";
import { AuthGuard } from "./guards/auth.guard";
import { StudentGuard } from "./guards/student.guard";
import { AdminGuard } from "./guards/admin.guard";

// Student Components
import { StudentCoursesComponent } from "./pages/student/courses.component";
import { StudentCourseDetailComponent } from "./pages/student/course-detail.component";
import { StudentCertificatesComponent } from "./pages/student/certificates.component";
import { StudentProfileComponent } from "./pages/student/profile.component";
import { StudentSettingsComponent } from "./pages/student/settings.component";
import { StudentQuizComponent } from "./pages/student/quiz.component";

// Admin Components
import { AdminUsersComponent } from "./pages/admin/users.component";
import { AdminCoursesComponent } from "./pages/admin/courses.component";
import { AdminQuizzesComponent } from "./pages/admin/quizzes.component";
import { AdminCategoriesComponent } from "./pages/admin/categories.component";
import { AdminEnrollmentsComponent } from "./pages/admin/enrollments.component";
import { AdminCertificatesComponent } from "./pages/admin/certificates.component";
import { AdminNotificationsComponent } from "./pages/admin/notifications.component";
import { AdminAnalyticsComponent } from "./pages/admin/analytics.component";
import { AdminSettingsComponent } from "./pages/admin/settings.component";
import { AdminCourseContentComponent } from "./pages/admin/course-content.component";

export const routes: Routes = [
  {
    path: "",
    component: MainLayoutComponent,
    children: [
      { path: "", component: HomeComponent },
      { path: "login", component: LoginComponent },
      { path: "signup", component: SignupComponent },

      // Student Routes
      {
        path: "student",
        canActivate: [StudentGuard],
        children: [
          { path: "dashboard", component: StudentDashboardComponent },
          { path: "courses", component: StudentCoursesComponent },
          { path: "courses/:id", component: StudentCourseDetailComponent },
          { path: "quiz/:id", component: StudentQuizComponent },
          { path: "certificates", component: StudentCertificatesComponent },
          { path: "profile", component: StudentProfileComponent },
          { path: "settings", component: StudentSettingsComponent },
        ],
      },

      // Admin Routes
      {
        path: "admin",
        canActivate: [AdminGuard],
        children: [
          { path: "dashboard", component: AdminDashboardComponent },
          { path: "users", component: AdminUsersComponent },
          { path: "courses", component: AdminCoursesComponent },
          { path: "courses/:id", component: AdminCourseContentComponent },
          { path: "modules", component: PlaceholderComponent },
          { path: "quizzes", component: AdminQuizzesComponent },
          { path: "certificates", component: AdminCertificatesComponent },
          { path: "analytics", component: AdminAnalyticsComponent },
          { path: "settings", component: AdminSettingsComponent },
          { path: "categories", component: AdminCategoriesComponent },
          { path: "enrollments", component: AdminEnrollmentsComponent },
          { path: "notifications", component: AdminNotificationsComponent },
        ],
      },

      // Public Routes
      { path: "courses", component: StudentCoursesComponent },
      {
        path: "profile",
        component: StudentProfileComponent,
        canActivate: [AuthGuard],
      },
      {
        path: "settings",
        component: StudentSettingsComponent,
        canActivate: [AuthGuard],
      },

      // Catch-all for unmatched routes
      { path: "**", redirectTo: "" },
    ],
  },
];
