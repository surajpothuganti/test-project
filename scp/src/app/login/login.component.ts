import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = signal('');
  password = signal('');
  error = signal('');
  loading = signal(false);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.error.set('');
    this.loading.set(true);

    this.authService.login(this.email(), this.password()).subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.success && response.user) {
          // Redirect based on user role
          switch (response.user.role) {
            case 'admin':
              this.router.navigate(['/admin-dashboard']);
              break;
            case 'faculty':
              this.router.navigate(['/faculty-dashboard']);
              break;
            case 'student':
              this.router.navigate(['/student-dashboard']);
              break;
            default:
              this.router.navigate(['/']);
          }
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Login failed. Please try again.');
      }
    });
  }

  signInWithGoogle(): void {
    // Google OAuth implementation would go here
    console.log('Google Sign-In clicked');
  }
}

