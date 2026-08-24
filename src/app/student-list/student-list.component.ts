import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Student } from '../student/student.model';
import { StudentService } from '../student.service';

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

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();

    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(term => {
        if (term.trim()) {
          this.studentService.search(term).subscribe(data => this.students = data);
        } else {
          this.loadStudents();
        }
      });
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchTerm);
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe(data => this.students = data);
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
        next: () => { this.refreshAfterChange(); this.showForm = false; },
        error: (err) => this.errorMsg = err.error ?? 'An error occurred while updating.'
      });
    } else {
      this.studentService.create(this.currentStudent).subscribe({
        next: () => { this.refreshAfterChange(); this.showForm = false; },
        error: (err) => this.errorMsg = err.error ?? 'An error occurred while adding.'
      });
    }
  }

  deleteStudent(id: number): void {
    this.studentService.delete(id).subscribe(() => this.refreshAfterChange());
  }

  cancelForm(): void {
    this.showForm = false;
  }

  private refreshAfterChange(): void {
    // Keep results consistent with whatever the user is currently searching for
    if (this.searchTerm.trim()) {
      this.studentService.search(this.searchTerm).subscribe(data => this.students = data);
    } else {
      this.loadStudents();
    }
  }
}