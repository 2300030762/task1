import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card">
      <h2>Student Profile</h2>
      <img [src]="avatarUrl" [alt]="studentName" width="64" height="64" style="border-radius: 50%;" />
      <p><strong>Name:</strong> {{ studentName }}</p>
      <p><strong>Department:</strong> {{ department }}</p>
      <p><strong>Email:</strong> {{ email }}</p>
      <p><strong>Marks:</strong> {{ marks }}</p>

      <div style="display: flex; gap: 10px; flex-wrap: wrap; margin: 12px 0;">
        <input [(ngModel)]="studentName" placeholder="Edit name" />
        <input [(ngModel)]="department" placeholder="Edit department" />
        <input type="number" [(ngModel)]="marks" min="0" max="100" />
      </div>

      <button [disabled]="marks >= 100" (click)="addBonus()">Add 5 Bonus Marks</button>
    </div>
  `,
})
export class StudentComponent {
  studentName = 'Aarav Sharma';
  department = 'CSE';
  email = 'aarav@example.com';
  marks = 82;
  avatarUrl = 'https://via.placeholder.com/64';

  addBonus() {
    this.marks = Math.min(100, this.marks + 5);
  }
}
