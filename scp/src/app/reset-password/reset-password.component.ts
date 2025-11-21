import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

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
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent implements OnInit {
  token = signal('');
  password = signal('');
  confirmPassword = signal('');
  message = signal('');
  error = signal('');
  loading = signal(false);
  tokenValid = signal(false);
  tokenChecking = signal(true);
  resetSuccess = signal(false);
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
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Get token from URL
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      if (token) {
        this.token.set(token);
        this.verifyToken(token);
      } else {
        this.tokenValid.set(false);
        this.tokenChecking.set(false);
        this.error.set('No reset token provided');
      }
    });
  }

  verifyToken(token: string): void {
    this.http.get<any>(`http://127.0.0.1:3232/api/auth/verify-reset-token/${token}`)
      .subscribe({
        next: (response) => {
          this.tokenChecking.set(false);
          if (response.success) {
            this.tokenValid.set(true);
          } else {
            this.tokenValid.set(false);
            this.error.set('Invalid or expired reset token');
          }
        },
        error: (err) => {
          this.tokenChecking.set(false);
          this.tokenValid.set(false);
          this.error.set(err.error?.message || 'Invalid or expired reset token');
        }
      });
  }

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
    this.message.set('');

    if (!this.password() || !this.confirmPassword()) {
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

    this.http.post<any>('http://127.0.0.1:3232/api/auth/reset-password', {
      token: this.token(),
      password: this.password()
    }).subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.success) {
          this.resetSuccess.set(true);
          this.message.set(response.message);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Failed to reset password. Please try again.');
      }
    });
  }
}

