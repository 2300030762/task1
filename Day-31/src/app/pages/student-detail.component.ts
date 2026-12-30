import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentApiService, StudentDto } from '../student-api.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      @if (student) {
        <h2>{{ student.studentName }}</h2>
        <p>Department: {{ student.department }}</p>
        <p>Email: {{ student.email }}</p>
        <p>Marks: {{ student.marks }}</p>
      } @else if (error) {
        <p class="error">{{ error }}</p>
      } @else {
        <p>Loading...</p>
      }
      <a routerLink="/students">Back to list</a>
    </div>
  `,
})
export class StudentDetailComponent implements OnInit {
  student: StudentDto | null = null;
  error = '';

  constructor(private route: ActivatedRoute, private api: StudentApiService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getById(id).subscribe({
        next: (data) => (this.student = data),
        error: () => (this.error = 'Student not found.'),
      });
    }
  }
}
