import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface StudentSummary {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <div class="card">
      <h3>{{ student.name }}</h3>
      <p>ID: {{ student.id }} | Dept: {{ student.department }} | Marks: {{ student.marks }}</p>
      <button (click)="studentSelected.emit(student)">Select Student</button>
    </div>
  `,
})
export class StudentCardComponent {
  @Input({ required: true }) student!: StudentSummary;
  @Output() studentSelected = new EventEmitter<StudentSummary>();
}
