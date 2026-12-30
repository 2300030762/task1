import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface StudentRecord {
  id: number;
  name: string;
  department: string;
  marks: number;
  fee: number;
  joined: Date;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="card">
        <h1>Directives and Pipes</h1>
        <label>Filter Department: </label>
        <select [(ngModel)]="selectedDepartment">
          <option value="ALL">All</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
      </div>

      <div class="card">
        <h3>Modern Control Flow (@if / @for / @switch)</h3>
        @if (filteredStudents.length === 0) {
          <p>No students match the selected department.</p>
        } @else {
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Dept</th>
                <th>Marks</th>
                <th>Fee</th>
                <th>Joined</th>
                <th>Standing</th>
              </tr>
            </thead>
            <tbody>
              @for (s of filteredStudents; track s.id) {
                <tr>
                  <td>{{ s.name | uppercase }}</td>
                  <td>{{ s.department | lowercase }}</td>
                  <td [ngStyle]="{ color: s.marks >= 85 ? '#15803d' : '#b45309' }">
                    {{ s.marks | number:'1.1-1' }}
                  </td>
                  <td>{{ s.fee | currency:'INR' }}</td>
                  <td>{{ s.joined | date:'mediumDate' }}</td>
                  <td [ngClass]="{ 'pass': s.marks >= 50, 'fail': s.marks < 50 }">
                    @switch (true) {
                      @case (s.marks >= 90) { Distinction }
                      @case (s.marks >= 75) { First Class }
                      @default { Pass }
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>

      <div class="card">
        <h3>Traditional Directives (*ngIf / *ngFor / *ngSwitch)</h3>
        <ul *ngIf="filteredStudents.length > 0">
          <li *ngFor="let s of filteredStudents" [ngSwitch]="s.department">
            {{ s.name }} -
            <span *ngSwitchCase="'CSE'">Computer Science</span>
            <span *ngSwitchCase="'ECE'">Electronics</span>
            <span *ngSwitchDefault>Other Department</span>
          </li>
        </ul>
      </div>
    </div>
  `,
  styles: [`.pass { font-weight: 600; color: #15803d; } .fail { color: #dc2626; }`],
})
export class AppComponent {
  selectedDepartment = 'ALL';
  students: StudentRecord[] = [
    { id: 1, name: 'Aarav Sharma', department: 'CSE', marks: 88.5, fee: 45000, joined: new Date(2024, 6, 15) },
    { id: 2, name: 'Diya Nair', department: 'ECE', marks: 92, fee: 42000, joined: new Date(2024, 6, 18) },
    { id: 3, name: 'Rohan Verma', department: 'IT', marks: 76.25, fee: 44000, joined: new Date(2024, 6, 20) },
  ];

  get filteredStudents(): StudentRecord[] {
    if (this.selectedDepartment === 'ALL') return this.students;
    return this.students.filter((s) => s.department === this.selectedDepartment);
  }
}
