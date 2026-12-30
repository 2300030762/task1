import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './components/home/home.component';
import { StudentComponent } from './components/student/student.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, StudentComponent, FooterComponent],
  template: `
    <div class="container">
      <app-header></app-header>
      <app-home></app-home>
      <app-student></app-student>
      <app-footer></app-footer>
    </div>
  `,
})
export class AppComponent {}
