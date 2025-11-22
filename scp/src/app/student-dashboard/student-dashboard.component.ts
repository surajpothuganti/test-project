import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css']
})
export class StudentDashboardComponent implements OnInit {
  activeTab: string = 'home';
  profile: any = null;
  tests: any[] = [];
  assignments: any[] = [];
  notes: any[] = [];
  codingProblems: any[] = [];
  leaderboard: any[] = [];
  
  selectedTest: any = null;
  selectedProblem: any = null;
  codeSubmission: string = '';
  selectedLanguage: string = 'javascript';

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadTests();
    this.loadAssignments();
    this.loadNotes();
    this.loadCodingProblems();
    this.loadLeaderboard();
  }

  loadProfile(): void {
    this.apiService.getStudentProfile().subscribe({
      next: (response) => {
        if (response.success) {
          this.profile = response.data;
        }
      },
      error: (error) => console.error('Error loading profile:', error)
    });
  }

  loadTests(): void {
    this.apiService.getStudentTests().subscribe({
      next: (response) => {
        if (response.success) {
          this.tests = response.data;
        }
      },
      error: (error) => console.error('Error loading tests:', error)
    });
  }

  loadAssignments(): void {
    this.apiService.getStudentAssignments().subscribe({
      next: (response) => {
        if (response.success) {
          this.assignments = response.data;
        }
      },
      error: (error) => console.error('Error loading assignments:', error)
    });
  }

  loadNotes(): void {
    this.apiService.getStudentNotes().subscribe({
      next: (response) => {
        if (response.success) {
          this.notes = response.data;
        }
      },
      error: (error) => console.error('Error loading notes:', error)
    });
  }

  loadCodingProblems(): void {
    this.apiService.getCodingProblems().subscribe({
      next: (response) => {
        if (response.success) {
          this.codingProblems = response.data;
        }
      },
      error: (error) => console.error('Error loading coding problems:', error)
    });
  }

  loadLeaderboard(): void {
    this.apiService.getLeaderboard().subscribe({
      next: (response) => {
        if (response.success) {
          this.leaderboard = response.data;
        }
      },
      error: (error) => console.error('Error loading leaderboard:', error)
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  viewTest(test: any): void {
    this.selectedTest = test;
  }

  startTest(testId: string): void {
    this.apiService.startTest(testId).subscribe({
      next: (response) => {
        if (response.success) {
          alert('Test started! Good luck!');
          this.loadTests();
        }
      },
      error: (error) => console.error('Error starting test:', error)
    });
  }

  viewProblem(problem: any): void {
    this.selectedProblem = problem;
    this.codeSubmission = '';
  }

  submitCode(): void {
    if (!this.selectedProblem) return;
    
    this.apiService.submitCode(this.selectedProblem._id, {
      code: this.codeSubmission,
      language: this.selectedLanguage
    }).subscribe({
      next: (response) => {
        if (response.success) {
          alert('Code submitted successfully!');
          this.loadCodingProblems();
          this.selectedProblem = null;
        }
      },
      error: (error) => console.error('Error submitting code:', error)
    });
  }

  downloadNote(note: any): void {
    this.apiService.trackNoteDownload(note._id).subscribe({
      next: () => {
        window.open(note.fileUrl, '_blank');
      },
      error: (error) => console.error('Error downloading note:', error)
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

