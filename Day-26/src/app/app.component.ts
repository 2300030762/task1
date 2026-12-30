import { Component } from '@angular/core';
import { StudentComponent } from './student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `<div class="container"><h1>Data Binding</h1><app-student></app-student></div>`,
})
export class AppComponent {}
