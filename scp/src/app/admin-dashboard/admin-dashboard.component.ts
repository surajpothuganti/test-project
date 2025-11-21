import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  activeTab: string = 'overview';
  analytics: any = null;
  colleges: any[] = [];
  batches: any[] = [];
  faculty: any[] = [];
  students: any[] = [];
  
  showCollegeModal = false;
  showBatchModal = false;
  showFacultyModal = false;
  showStudentModal = false;
  
  collegeForm: any = {};
  batchForm: any = {};
  facultyForm: any = {};
  studentForm: any = {};
  
  isEdit = false;
  editId: string = '';

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAnalytics();
    this.loadColleges();
    this.loadBatches();
    this.loadFaculty();
    this.loadStudents();
  }

  loadAnalytics(): void {
    this.apiService.getAdminAnalytics().subscribe({
      next: (response) => {
        if (response.success) {
          this.analytics = response.data;
        }
      },
      error: (error) => console.error('Error loading analytics:', error)
    });
  }

  loadColleges(): void {
    this.apiService.getColleges().subscribe({
      next: (response) => {
        if (response.success) {
          this.colleges = response.data;
        }
      },
      error: (error) => console.error('Error loading colleges:', error)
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

  loadFaculty(): void {
    this.apiService.getFaculty().subscribe({
      next: (response) => {
        if (response.success) {
          this.faculty = response.data;
        }
      },
      error: (error) => console.error('Error loading faculty:', error)
    });
  }

  loadStudents(): void {
    this.apiService.getStudents().subscribe({
      next: (response) => {
        if (response.success) {
          this.students = response.data;
        }
      },
      error: (error) => console.error('Error loading students:', error)
    });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  // College Management
  openCollegeModal(college?: any): void {
    if (college) {
      this.isEdit = true;
      this.editId = college._id;
      this.collegeForm = { ...college };
    } else {
      this.isEdit = false;
      this.collegeForm = {};
    }
    this.showCollegeModal = true;
  }

  closeCollegeModal(): void {
    this.showCollegeModal = false;
    this.collegeForm = {};
  }

  saveCollege(): void {
    if (this.isEdit) {
      this.apiService.updateCollege(this.editId, this.collegeForm).subscribe({
        next: () => {
          this.loadColleges();
          this.closeCollegeModal();
        },
        error: (error) => console.error('Error updating college:', error)
      });
    } else {
      this.apiService.createCollege(this.collegeForm).subscribe({
        next: () => {
          this.loadColleges();
          this.closeCollegeModal();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error creating college:', error)
      });
    }
  }

  deleteCollege(id: string): void {
    if (confirm('Are you sure you want to delete this college?')) {
      this.apiService.deleteCollege(id).subscribe({
        next: () => {
          this.loadColleges();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error deleting college:', error)
      });
    }
  }

  // Batch Management
  openBatchModal(batch?: any): void {
    if (batch) {
      this.isEdit = true;
      this.editId = batch._id;
      this.batchForm = { ...batch };
    } else {
      this.isEdit = false;
      this.batchForm = {};
    }
    this.showBatchModal = true;
  }

  closeBatchModal(): void {
    this.showBatchModal = false;
    this.batchForm = {};
  }

  saveBatch(): void {
    if (this.isEdit) {
      this.apiService.updateBatch(this.editId, this.batchForm).subscribe({
        next: () => {
          this.loadBatches();
          this.closeBatchModal();
        },
        error: (error) => console.error('Error updating batch:', error)
      });
    } else {
      this.apiService.createBatch(this.batchForm).subscribe({
        next: () => {
          this.loadBatches();
          this.closeBatchModal();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error creating batch:', error)
      });
    }
  }

  deleteBatch(id: string): void {
    if (confirm('Are you sure you want to delete this batch?')) {
      this.apiService.deleteBatch(id).subscribe({
        next: () => {
          this.loadBatches();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error deleting batch:', error)
      });
    }
  }

  // Faculty Management
  openFacultyModal(member?: any): void {
    if (member) {
      this.isEdit = true;
      this.editId = member._id;
      this.facultyForm = { ...member };
    } else {
      this.isEdit = false;
      this.facultyForm = {};
    }
    this.showFacultyModal = true;
  }

  closeFacultyModal(): void {
    this.showFacultyModal = false;
    this.facultyForm = {};
  }

  saveFaculty(): void {
    if (this.isEdit) {
      this.apiService.updateFaculty(this.editId, this.facultyForm).subscribe({
        next: () => {
          this.loadFaculty();
          this.closeFacultyModal();
        },
        error: (error) => console.error('Error updating faculty:', error)
      });
    } else {
      this.apiService.createFaculty(this.facultyForm).subscribe({
        next: () => {
          this.loadFaculty();
          this.closeFacultyModal();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error creating faculty:', error)
      });
    }
  }

  deleteFaculty(id: string): void {
    if (confirm('Are you sure you want to delete this faculty member?')) {
      this.apiService.deleteFaculty(id).subscribe({
        next: () => {
          this.loadFaculty();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error deleting faculty:', error)
      });
    }
  }

  // Student Management
  openStudentModal(student?: any): void {
    if (student) {
      this.isEdit = true;
      this.editId = student._id;
      this.studentForm = { ...student };
    } else {
      this.isEdit = false;
      this.studentForm = {};
    }
    this.showStudentModal = true;
  }

  closeStudentModal(): void {
    this.showStudentModal = false;
    this.studentForm = {};
  }

  saveStudent(): void {
    if (this.isEdit) {
      this.apiService.updateStudent(this.editId, this.studentForm).subscribe({
        next: () => {
          this.loadStudents();
          this.closeStudentModal();
        },
        error: (error) => console.error('Error updating student:', error)
      });
    } else {
      this.apiService.createStudent(this.studentForm).subscribe({
        next: () => {
          this.loadStudents();
          this.closeStudentModal();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error creating student:', error)
      });
    }
  }

  deleteStudent(id: string): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.apiService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
          this.loadAnalytics();
        },
        error: (error) => console.error('Error deleting student:', error)
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

