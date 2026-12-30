import { Component } from '@angular/core';
import { StudentCardComponent, StudentSummary } from '../student-card/student-card.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [StudentCardComponent],
  template: `
    <div class="card">
      <h2>Selected Student (from Child @Output)</h2>
      @if (selected) {
        <p>{{ selected.name }} ({{ selected.department }}) - Marks: {{ selected.marks }}</p>
      } @else {
        <p>Click a student card below.</p>
      }
    </div>
    @for (student of students; track student.id) {
      <app-student-card [student]="student" (studentSelected)="onSelect($event)"></app-student-card>
    }
  `,
})
export class ParentComponent {
  students: StudentSummary[] = [
    { id: 1, name: 'Aarav Sharma', department: 'CSE', marks: 88 },
    { id: 2, name: 'Diya Nair', department: 'ECE', marks: 91 },
    { id: 3, name: 'Rohan Verma', department: 'IT', marks: 76 },
  ];
  selected: StudentSummary | null = null;

  onSelect(student: StudentSummary) {
    this.selected = student;
  }
}
