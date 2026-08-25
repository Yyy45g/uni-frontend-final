import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student, Page } from './student/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private baseUrl = 'http://localhost:8080/api/students';

  constructor(private http: HttpClient) {}

  getAll(page: number, size: number): Observable<Page<Student>> {
    return this.http.get<Page<Student>>(this.baseUrl, { params: { page, size } });
  }

  search(query: string, page: number, size: number): Observable<Page<Student>> {
    return this.http.get<Page<Student>>(`${this.baseUrl}/search`, { params: { query, page, size } });
  }

  create(student: Student): Observable<Student> {
    return this.http.post<Student>(this.baseUrl, student);
  }

  update(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/${id}`, student);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}