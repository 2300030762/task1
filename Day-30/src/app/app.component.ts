import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container">
      <h1>Services and Dependency Injection</h1>
      <div class="card">
        <input [(ngModel)]="name" placeholder="Name" />
        <input [(ngModel)]="department" placeholder="Department" />
        <input type="number" [(ngModel)]="marks" placeholder="Marks" />
        <button (click)="add()">Add</button>
      </div>
      <div class="card">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Dept</th><th>Marks</th><th>Action</th></tr></thead>
          <tbody>
            @for (s of students; track s.id) {
              <tr>
                <td>{{ s.id }}</td>
                <td>{{ s.name }}</td>
                <td>{{ s.department }}</td>
                <td>{{ s.marks }}</td>
                <td><button (click)="remove(s.id)">Delete</button></td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AppComponent implements OnInit {
  students: Student[] = [];
  name = '';
  department = 'CSE';
  marks = 80;

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.students = this.studentService.getStudents();
  }

  add() {
    if (!this.name.trim()) return;
    this.studentService.addStudent({ name: this.name.trim(), department: this.department, marks: this.marks });
    this.name = '';
    this.students = this.studentService.getStudents();
  }

  remove(id: number) {
    this.studentService.deleteStudent(id);
    this.students = this.studentService.getStudents();
  }
}
