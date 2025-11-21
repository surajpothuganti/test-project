import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

interface PasswordStrength {
  score: number;
  label: string;
  color: string;
  requirements: {
    minLength: boolean;
    hasUpperCase: boolean;
    hasLowerCase: boolean;
    hasNumber: boolean;
    hasSpecialChar: boolean;
  };
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  name = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  error = signal('');
  loading = signal(false);
  passwordStrength = signal<PasswordStrength>({
    score: 0,
    label: '',
    color: '',
    requirements: {
      minLength: false,
      hasUpperCase: false,
      hasLowerCase: false,
      hasNumber: false,
      hasSpecialChar: false
    }
  });
  showPasswordRequirements = signal(false);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onPasswordChange(value: string): void {
    this.password.set(value);
    this.checkPasswordStrength(value);
  }

  onPasswordFocus(): void {
    this.showPasswordRequirements.set(true);
  }

  onPasswordBlur(): void {
    if (!this.password()) {
      this.showPasswordRequirements.set(false);
    }
  }

  checkPasswordStrength(password: string): void {
    const requirements = {
      minLength: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };

    const score = Object.values(requirements).filter(Boolean).length;
    
    let label = '';
    let color = '';

    if (password.length === 0) {
      label = '';
      color = '';
    } else if (score <= 2) {
      label = 'Weak';
      color = '#c53030';
    } else if (score <= 3) {
      label = 'Medium';
      color = '#dd6b20';
    } else if (score <= 4) {
      label = 'Good';
      color = '#38a169';
    } else {
      label = 'Strong';
      color = '#2f855a';
    }

    this.passwordStrength.set({ score, label, color, requirements });
  }

  onSubmit(): void {
    this.error.set('');

    // Validation
    if (!this.name() || !this.email() || !this.password() || !this.confirmPassword()) {
      this.error.set('Please fill in all fields');
      return;
    }

    if (this.password() !== this.confirmPassword()) {
      this.error.set('Passwords do not match');
      return;
    }

    const strength = this.passwordStrength();
    if (strength.score < 3) {
      this.error.set('Please choose a stronger password');
      return;
    }

    this.loading.set(true);

    const userData = {
      email: this.email(),
      password: this.password(),
      name: this.name(),
      role: 'student' // Default role for signup
    };

    this.authService.register(userData).subscribe({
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
        this.error.set(err.error?.message || 'Registration failed. Please try again.');
      }
    });
  }

  signInWithGoogle(): void {
    // Google OAuth implementation would go here
    console.log('Google Sign-In clicked');
  }
}

