import { Component } from '@angular/core';
import { ChildLifecycleComponent } from './child-lifecycle/child-lifecycle.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChildLifecycleComponent],
  template: `
    <div class="container">
      <h1>Angular Lifecycle Methods</h1>
      <div class="card">
        <button (click)="changeName()">Change Input Name</button>{' '}
        <button (click)="visible = !visible">{{ visible ? 'Destroy Child' : 'Create Child' }}</button>
      </div>
      @if (visible) {
        <app-child-lifecycle [studentName]="name"></app-child-lifecycle>
      }
    </div>
  `,
})
export class AppComponent {
  visible = true;
  name = 'Aarav Sharma';

  changeName() {
    this.name = this.name === 'Aarav Sharma' ? 'Diya Nair' : 'Aarav Sharma';
  }
}
