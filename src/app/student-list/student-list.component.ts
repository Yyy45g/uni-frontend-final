import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Student } from '../student/student.model';
import { StudentService } from '../student.service';
import { TranslationService } from '../translation/translation.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  showForm = false;
  isEditMode = false;
  currentStudent: Student = { name: '', email: '', level: 1, grade: 0 };
  errorMsg = '';

  searchTerm = '';
  private searchSubject = new Subject<string>();

  currentPage = 0;
  pageSize = 5;
  totalPages = 0;
  totalElements = 0;

  constructor(
    private studentService: StudentService,
    public translation: TranslationService
  ) {}

  ngOnInit(): void {
    this.loadStudents();
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => {
        this.currentPage = 0;
        this.loadStudents();
      });
  }

  toggleLang(): void {
    this.translation.toggle();
  }

  // ... باقي الـ methods زي ما هي من غير أي تغيير
  onSearchChange(): void {
    this.searchSubject.next(this.searchTerm);
  }

  loadStudents(): void {
    if (this.searchTerm.trim()) {
      this.studentService.search(this.searchTerm, this.currentPage, this.pageSize).subscribe(res => {
        this.students = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
      });
    } else {
      this.studentService.getAll(this.currentPage, this.pageSize).subscribe(res => {
        this.students = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
      });
    }
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages) return;
    this.currentPage = page;
    this.loadStudents();
  }

  nextPage(): void { this.goToPage(this.currentPage + 1); }
  prevPage(): void { this.goToPage(this.currentPage - 1); }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  openAddForm(): void {
    this.isEditMode = false;
    this.currentStudent = { name: '', email: '', level: 1, grade: 0 };
    this.errorMsg = '';
    this.showForm = true;
  }

  openEditForm(student: Student): void {
    this.isEditMode = true;
    this.currentStudent = { ...student };
    this.errorMsg = '';
    this.showForm = true;
  }

  submitForm(): void {
    this.errorMsg = '';
    if (this.isEditMode && this.currentStudent.id) {
      this.studentService.update(this.currentStudent.id, this.currentStudent).subscribe({
        next: () => { this.loadStudents(); this.showForm = false; },
        error: (err) => this.errorMsg = this.extractErrorMessage(err)
      });
    } else {
      this.studentService.create(this.currentStudent).subscribe({
        next: () => { this.loadStudents(); this.showForm = false; },
        error: (err) => this.errorMsg = this.extractErrorMessage(err)
      });
    }
  }

  deleteStudent(id: number): void {
    this.studentService.delete(id).subscribe(() => this.loadStudents());
  }

  cancelForm(): void {
    this.showForm = false;
  }

  private extractErrorMessage(err: any): string {
    if (typeof err.error === 'string') return err.error;
    if (err.error && typeof err.error === 'object') return Object.values(err.error).join(', ');
    return 'An unexpected error occurred';
  }
}