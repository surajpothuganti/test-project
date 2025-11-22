import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { FacultyDashboardComponent } from './faculty-dashboard/faculty-dashboard.component';
import { StudentDashboardComponent } from './student-dashboard/student-dashboard.component';
import { authGuard, roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { 
    path: 'admin-dashboard', 
    component: AdminDashboardComponent,
    canActivate: [roleGuard(['admin'])]
  },
  { 
    path: 'faculty-dashboard', 
    component: FacultyDashboardComponent,
    canActivate: [roleGuard(['faculty', 'admin'])]
  },
  { 
    path: 'student-dashboard', 
    component: StudentDashboardComponent,
    canActivate: [roleGuard(['student'])]
  },
  { path: '**', redirectTo: '/login' }
];
