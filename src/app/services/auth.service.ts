import { Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable, of } from "rxjs";
import { tap, catchError } from "rxjs/operators";
import { User, AuthResponse } from "../models";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = "/api/auth"; // Will be replaced with actual backend URL
  private currentUserSubject = new BehaviorSubject<User | null>(
    this.getUserFromStorage(),
  );
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const user = this.getUserFromStorage();
    if (user && this.isTokenValid()) {
      this.currentUserSubject.next(user);
    } else {
      this.logout();
    }
  }

  private getUserFromStorage(): User | null {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  }

  private isTokenValid(): boolean {
    const token = localStorage.getItem("token");
    if (!token) return false;

    try {
      if (token.startsWith("demo-token-")) {
        return true;
      }
      const decoded = JSON.parse(atob(token.split(".")[1]));
      return decoded.exp * 1000 > Date.now();
    } catch {
      return true;
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    // For demo purposes, simulating login
    // In production, this would call actual backend
    return this.simulateLogin(email, password).pipe(
      tap((response: AuthResponse) => {
        this.setSession(response);
      }),
    );
  }

  signup(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ): Observable<AuthResponse> {
    // For demo purposes, simulating signup
    return this.simulateSignup(email, password, firstName, lastName).pipe(
      tap((response: AuthResponse) => {
        this.setSession(response);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("currentUser");
    this.currentUserSubject.next(null);
    this.router.navigate(["/"]);
  }

  private setSession(response: AuthResponse): void {
    localStorage.setItem("token", response.token);
    localStorage.setItem("refreshToken", response.refreshToken);
    localStorage.setItem("currentUser", JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem("token");
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && this.isTokenValid();
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === "admin";
  }

  isStudent(): boolean {
    const user = this.getCurrentUser();
    return user?.role === "student";
  }

  // Demo methods for testing
  private simulateLogin(
    email: string,
    password: string,
  ): Observable<AuthResponse> {
    const demoUsers: Record<
      string,
      Omit<AuthResponse, "token" | "refreshToken">
    > = {
      "admin@lms.com": {
        user: {
          id: "1",
          email: "admin@lms.com",
          firstName: "Admin",
          lastName: "User",
          role: "admin",
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
      "student@lms.com": {
        user: {
          id: "2",
          email: "student@lms.com",
          firstName: "John",
          lastName: "Doe",
          role: "student",
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    };

    const userResponse = demoUsers[email];
    if (userResponse && password === "password") {
      return of({
        ...userResponse,
        token: "demo-token-" + Date.now(),
        refreshToken: "demo-refresh-token-" + Date.now(),
      });
    }

    return of({
      token: "demo-token-" + Date.now(),
      refreshToken: "demo-refresh-token-" + Date.now(),
      user: {
        id: Math.random().toString(),
        email,
        firstName: "User",
        lastName: "Demo",
        role: "student",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  private simulateSignup(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ): Observable<AuthResponse> {
    return of({
      token: "demo-token-" + Date.now(),
      refreshToken: "demo-refresh-token-" + Date.now(),
      user: {
        id: Math.random().toString(),
        email,
        firstName,
        lastName,
        role: "student",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }
}
