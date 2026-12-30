import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentApiService, StudentDto } from '../student-api.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      <h2>Students</h2>
      @if (loading) {
        <p>Loading students...</p>
      } @else if (error) {
        <p class="error">{{ error }}</p>
      } @else {
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Dept</th><th>Marks</th><th></th></tr></thead>
          <tbody>
            @for (s of students; track s.studentId) {
              <tr>
                <td>{{ s.studentId }}</td>
                <td>{{ s.studentName }}</td>
                <td>{{ s.department }}</td>
                <td>{{ s.marks }}</td>
                <td><a [routerLink]="['/students', s.studentId]">Details</a></td>
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
})
export class StudentsComponent implements OnInit {
  students: StudentDto[] = [];
  loading = true;
  error = '';

  constructor(private api: StudentApiService) {}

  ngOnInit() {
    this.api.getAll().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load students. Make sure the Spring Boot API is running on port 8080.';
        this.loading = false;
      },
    });
  }
}
