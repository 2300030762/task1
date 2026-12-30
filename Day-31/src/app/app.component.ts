import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="container">
      <nav class="card">
        <a routerLink="/home">Home</a>
        <a routerLink="/students">Students</a>
        <a routerLink="/add-student">Add Student</a>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
})
export class AppComponent {}
