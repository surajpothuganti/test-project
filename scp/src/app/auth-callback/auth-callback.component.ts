import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-auth-callback',
  standalone: true,
  template: `
    <div class="callback-container">
      <div class="spinner"></div>
      <p>Completing sign in...</p>
    </div>
  `,
  styles: [`
    .callback-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 20px;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    p {
      font-size: 18px;
      font-weight: 500;
    }
  `]
})
export class AuthCallbackComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      const userStr = params['user'];
      const error = params['error'];

      if (error) {
        console.error('OAuth Error:', error); // Log the specific error
        this.router.navigate(['/login'], { 
          queryParams: { error: 'Authentication failed. Please try again.' } 
        });
        return;
      }

      if (token && userStr) {
        try {
          // Ensure we handle potential double encoding or raw JSON strings
          const decodedUserStr = decodeURIComponent(userStr);
          const user = JSON.parse(decodedUserStr);
          
          this.authService.handleOAuthSuccess(token, user);
          
          // Use replaceUrl: true to prevent the user from navigating back to the callback URL with the token
          this.router.navigate(['/'], { replaceUrl: true });
        } catch (e) {
          console.error('Error parsing user data:', e);
          this.router.navigate(['/login'], { 
             queryParams: { error: 'Invalid user data received.' }
          });
        }
      } else {
        console.warn('Missing token or user data in callback');
        this.router.navigate(['/login']);
      }
    });
  }
}