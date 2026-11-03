import { Injectable, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap, of } from 'rxjs';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { API_ENDPOINTS } from '../constants/api-endpoints.constant';
import { APP_CONSTANTS } from '../constants/app.constants';
import { UserProfile, AuthResponse, LoginCredentials, RegisterPayload } from '../models/user.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiService = inject(ApiService);
  private readonly storageService = inject(StorageService);
  private readonly router = inject(Router);

  // Angular Signal reactive state
  readonly currentUser = signal<UserProfile | null>(
    this.storageService.getItem<UserProfile>(APP_CONSTANTS.STORAGE_KEYS.USER_PROFILE)
  );

  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'ADMIN');
  readonly userRole = computed(() => this.currentUser()?.role ?? null);

  getAccessToken(): string | null {
    return this.storageService.getItem<string>(APP_CONSTANTS.STORAGE_KEYS.AUTH_TOKEN);
  }

  getRefreshToken(): string | null {
    return this.storageService.getItem<string>(APP_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN);
  }

  login(credentials: LoginCredentials): Observable<ApiResponse<AuthResponse>> {
    return this.apiService.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.AUTH.LOGIN, credentials).pipe(
      tap((response) => {
        if (response?.data?.tokens && response?.data?.user) {
          this.setSession(response.data);
        }
      })
    );
  }

  register(payload: RegisterPayload): Observable<ApiResponse<AuthResponse>> {
    return this.apiService.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.AUTH.REGISTER, payload).pipe(
      tap((response) => {
        if (response?.data?.tokens && response?.data?.user) {
          this.setSession(response.data);
        }
      })
    );
  }

  logout(): Observable<boolean> {
    this.storageService.removeItem(APP_CONSTANTS.STORAGE_KEYS.AUTH_TOKEN);
    this.storageService.removeItem(APP_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN);
    this.storageService.removeItem(APP_CONSTANTS.STORAGE_KEYS.USER_PROFILE);
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
    return of(true);
  }

  private setSession(authData: AuthResponse): void {
    this.storageService.setItem(APP_CONSTANTS.STORAGE_KEYS.AUTH_TOKEN, authData.tokens.accessToken);
    this.storageService.setItem(APP_CONSTANTS.STORAGE_KEYS.REFRESH_TOKEN, authData.tokens.refreshToken);
    this.storageService.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_PROFILE, authData.user);
    this.currentUser.set(authData.user);
  }
}

