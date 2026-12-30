import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { StudentsComponent } from './pages/students.component';
import { StudentDetailComponent } from './pages/student-detail.component';
import { AddStudentComponent } from './pages/add-student.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'students/:id', component: StudentDetailComponent },
  { path: 'add-student', component: AddStudentComponent },
];
