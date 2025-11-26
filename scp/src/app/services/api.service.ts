import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://127.0.0.1:3232/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // Admin APIs
  getColleges(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin/colleges`, { headers: this.getHeaders() });
  }

  createCollege(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/colleges`, data, { headers: this.getHeaders() });
  }

  updateCollege(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/colleges/${id}`, data, { headers: this.getHeaders() });
  }

  deleteCollege(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/colleges/${id}`, { headers: this.getHeaders() });
  }

  getBatches(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin/batches`, { headers: this.getHeaders() });
  }

  createBatch(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/batches`, data, { headers: this.getHeaders() });
  }

  updateBatch(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/batches/${id}`, data, { headers: this.getHeaders() });
  }

  deleteBatch(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/batches/${id}`, { headers: this.getHeaders() });
  }

  getFaculty(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin/faculty`, { headers: this.getHeaders() });
  }

  createFaculty(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/faculty`, data, { headers: this.getHeaders() });
  }

  updateFaculty(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/faculty/${id}`, data, { headers: this.getHeaders() });
  }

  deleteFaculty(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/faculty/${id}`, { headers: this.getHeaders() });
  }

  getStudents(filters?: any): Observable<any> {
    let url = `${this.baseUrl}/admin/students`;
    if (filters) {
      const params = new URLSearchParams(filters).toString();
      url += `?${params}`;
    }
    return this.http.get(url, { headers: this.getHeaders() });
  }

  createStudent(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/students`, data, { headers: this.getHeaders() });
  }

  updateStudent(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/students/${id}`, data, { headers: this.getHeaders() });
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/students/${id}`, { headers: this.getHeaders() });
  }

  getAdminAnalytics(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin/analytics`, { headers: this.getHeaders() });
  }

  // Faculty APIs
  getFacultyTests(): Observable<any> {
    return this.http.get(`${this.baseUrl}/faculty/tests`, { headers: this.getHeaders() });
  }

  createTest(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/faculty/tests`, data, { headers: this.getHeaders() });
  }

  updateTest(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/faculty/tests/${id}`, data, { headers: this.getHeaders() });
  }

  deleteTest(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/faculty/tests/${id}`, { headers: this.getHeaders() });
  }

  getTestResults(testId?: string): Observable<any> {
    if(testId)return this.http.get(`${this.baseUrl}/faculty/tests/${testId}/results`, { headers: this.getHeaders() });
    else return this.http.get(`${this.baseUrl}/student/test-results`, { headers: this.getHeaders() });

  }

  getFacultyAssignments(): Observable<any> {
    return this.http.get(`${this.baseUrl}/faculty/assignments`, { headers: this.getHeaders() });
  }

  createAssignment(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/faculty/assignments`, data, { headers: this.getHeaders() });
  }

  updateAssignment(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/faculty/assignments/${id}`, data, { headers: this.getHeaders() });
  }

  deleteAssignment(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/faculty/assignments/${id}`, { headers: this.getHeaders() });
  }

  getAssignmentSubmissions(assignmentId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/faculty/assignments/${assignmentId}/submissions`, { headers: this.getHeaders() });
  }

  evaluateSubmission(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/faculty/submissions/${id}/evaluate`, data, { headers: this.getHeaders() });
  }

  getFacultyNotes(): Observable<any> {
    return this.http.get(`${this.baseUrl}/faculty/notes`, { headers: this.getHeaders() });
  }

  createNote(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/faculty/notes`, data, { headers: this.getHeaders() });
  }

  updateNote(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/faculty/notes/${id}`, data, { headers: this.getHeaders() });
  }

  deleteNote(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/faculty/notes/${id}`, { headers: this.getHeaders() });
  }

  getBatchPerformance(batchId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/faculty/batches/${batchId}/performance`, { headers: this.getHeaders() });
  }

  getFacultyProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/faculty/profile`, { headers: this.getHeaders() });
  }

  // Student APIs
  getStudentProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/profile`, { headers: this.getHeaders() });
  }

  getStudentTests(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/tests`, { headers: this.getHeaders() });
  }

  getTest(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/tests/${id}`, { headers: this.getHeaders() });
  }

  startTest(id: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/student/tests/${id}/start`, {}, { headers: this.getHeaders() });
  }

  submitTest(resultId: string, answers: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/student/test-results/${resultId}/submit`, { answers }, { headers: this.getHeaders() });
  }

  // getTestResults(): Observable<any> {
  //   return this.http.get(`${this.baseUrl}/student/test-results`, { headers: this.getHeaders() });
  // }

  getStudentAssignments(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/assignments`, { headers: this.getHeaders() });
  }

  submitAssignment(id: string, data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/student/assignments/${id}/submit`, data, { headers: this.getHeaders() });
  }

  getStudentNotes(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/notes`, { headers: this.getHeaders() });
  }

  trackNoteDownload(id: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/student/notes/${id}/download`, {}, { headers: this.getHeaders() });
  }

  getCodingProblems(filters?: any): Observable<any> {
    let url = `${this.baseUrl}/student/coding-problems`;
    if (filters) {
      const params = new URLSearchParams(filters).toString();
      url += `?${params}`;
    }
    return this.http.get(url, { headers: this.getHeaders() });
  }

  getCodingProblem(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/coding-problems/${id}`, { headers: this.getHeaders() });
  }

  submitCode(problemId: string, data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/student/coding-problems/${problemId}/submit`, data, { headers: this.getHeaders() });
  }

  getLeaderboard(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/leaderboard`, { headers: this.getHeaders() });
  }
}

