import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentApiService, StudentDto } from '../student-api.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="card" (ngSubmit)="save()">
      <h2>Add Student</h2>
      <div style="display: grid; gap: 10px; max-width: 400px;">
        <input [(ngModel)]="student.studentName" name="studentName" placeholder="Name" required />
        <input [(ngModel)]="student.department" name="department" placeholder="Department" required />
        <input [(ngModel)]="student.email" name="email" type="email" placeholder="Email" required />
        <input [(ngModel)]="student.marks" name="marks" type="number" min="0" max="100" required />
        <button type="submit">Save</button>
      </div>
      @if (error) {
        <p class="error">{{ error }}</p>
      }
    </form>
  `,
})
export class AddStudentComponent {
  student: StudentDto = { studentName: '', department: 'CSE', email: '', marks: 0 };
  error = '';

  constructor(private api: StudentApiService, private router: Router) {}

  save() {
    this.api.create(this.student).subscribe({
      next: () => this.router.navigate(['/students']),
      error: () => (this.error = 'Failed to save student.'),
    });
  }
}
