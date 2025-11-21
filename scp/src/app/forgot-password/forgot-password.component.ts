import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {
  email = signal('');
  message = signal('');
  error = signal('');
  loading = signal(false);
  submitted = signal(false);

  constructor(private http: HttpClient) {}

  onSubmit(): void {
    this.error.set('');
    this.message.set('');

    if (!this.email()) {
      this.error.set('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email())) {
      this.error.set('Please enter a valid email address');
      return;
    }

    this.loading.set(true);

    this.http.post<any>('http://127.0.0.1:3232/api/auth/forgot-password', {
      email: this.email()
    }).subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.success) {
          this.submitted.set(true);
          this.message.set(response.message);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Failed to send reset email. Please try again.');
      }
    });
  }
}

