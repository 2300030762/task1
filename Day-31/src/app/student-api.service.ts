import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface StudentDto {
  studentId?: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private readonly baseUrl = 'http://localhost:8080/students';

  constructor(private http: HttpClient) {}

  getAll(): Observable<StudentDto[]> {
    return this.http.get<StudentDto[]>(this.baseUrl);
  }

  getById(id: string): Observable<StudentDto> {
    return this.http.get<StudentDto>(`${this.baseUrl}/${id}`);
  }

  create(student: StudentDto): Observable<StudentDto> {
    return this.http.post<StudentDto>(this.baseUrl, student);
  }
}
