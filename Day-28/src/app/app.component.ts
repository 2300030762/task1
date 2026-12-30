import { Component } from '@angular/core';
import { ParentComponent } from './parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `<div class="container"><h1>Nested Components</h1><app-parent></app-parent></div>`,
})
export class AppComponent {}
