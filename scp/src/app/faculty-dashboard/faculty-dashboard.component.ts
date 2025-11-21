import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-faculty-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './faculty-dashboard.component.html',
  styleUrls: ['./faculty-dashboard.component.css']
})
export class FacultyDashboardComponent implements OnInit {
  activeTab: string = 'tests';
  profile: any = null;
  tests: any[] = [];
  assignments: any[] = [];
  notes: any[] = [];
  
  showTestModal = false;
  showAssignmentModal = false;
  showNoteModal = false;
  
  testForm: any = {};
  assignmentForm: any = {};
  noteForm: any = {};
  
  batches: any[] = [];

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
    this.loadBatches();
  }

  loadProfile(): void {
    this.apiService.getFacultyProfile().subscribe({
      next: (response) => {
        if (response.success) {
          this.profile = response.data;
        }
      },
      error: (error) => console.error('Error loading profile:', error)
    });
  }

  loadTests(): void {
    this.apiService.getFacultyTests().subscribe({
      next: (response) => {
        if (response.success) {
          this.tests = response.data;
        }
      },
      error: (error) => console.error('Error loading tests:', error)
    });
  }

  loadAssignments(): void {
    this.apiService.getFacultyAssignments().subscribe({
      next: (response) => {
        if (response.success) {
          this.assignments = response.data;
        }
      },
      error: (error) => console.error('Error loading assignments:', error)
    });
  }

  loadNotes(): void {
    this.apiService.getFacultyNotes().subscribe({
      next: (response) => {
        if (response.success) {
          this.notes = response.data;
        }
      },
      error: (error) => console.error('Error loading notes:', error)
    });
  }

  loadBatches(): void {
    this.apiService.getBatches().subscribe({
      next: (response) => {
        if (response.success) {
          this.batches = response.data;
        }
      },
      error: (error) => console.error('Error loading batches:', error)
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  // Test Management
  openTestModal(): void {
    this.testForm = {
      questions: []
    };
    this.showTestModal = true;
  }

  closeTestModal(): void {
    this.showTestModal = false;
    this.testForm = {};
  }

  saveTest(): void {
    this.apiService.createTest(this.testForm).subscribe({
      next: () => {
        this.loadTests();
        this.closeTestModal();
      },
      error: (error) => console.error('Error creating test:', error)
    });
  }

  deleteTest(id: string): void {
    if (confirm('Delete this test?')) {
      this.apiService.deleteTest(id).subscribe({
        next: () => this.loadTests(),
        error: (error) => console.error('Error deleting test:', error)
      });
    }
  }

  // Assignment Management
  openAssignmentModal(): void {
    this.assignmentForm = {};
    this.showAssignmentModal = true;
  }

  closeAssignmentModal(): void {
    this.showAssignmentModal = false;
    this.assignmentForm = {};
  }

  saveAssignment(): void {
    this.apiService.createAssignment(this.assignmentForm).subscribe({
      next: () => {
        this.loadAssignments();
        this.closeAssignmentModal();
      },
      error: (error) => console.error('Error creating assignment:', error)
    });
  }

  deleteAssignment(id: string): void {
    if (confirm('Delete this assignment?')) {
      this.apiService.deleteAssignment(id).subscribe({
        next: () => this.loadAssignments(),
        error: (error) => console.error('Error deleting assignment:', error)
      });
    }
  }

  // Note Management
  openNoteModal(): void {
    this.noteForm = {};
    this.showNoteModal = true;
  }

  closeNoteModal(): void {
    this.showNoteModal = false;
    this.noteForm = {};
  }

  saveNote(): void {
    this.apiService.createNote(this.noteForm).subscribe({
      next: () => {
        this.loadNotes();
        this.closeNoteModal();
      },
      error: (error) => console.error('Error creating note:', error)
    });
  }

  deleteNote(id: string): void {
    if (confirm('Delete this note?')) {
      this.apiService.deleteNote(id).subscribe({
        next: () => this.loadNotes(),
        error: (error) => console.error('Error deleting note:', error)
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

