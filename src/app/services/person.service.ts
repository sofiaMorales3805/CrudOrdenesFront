import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private apiUrl = 'http://localhost:5065/api/Person';
  constructor(private http: HttpClient) {}

  // Obtener todas las personas
  getAll(): Observable<Person[]>{
    return this.http.get<Person[]>(this.apiUrl);
  }
  
  // Obtener una persona por ID
  getById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.apiUrl}/${id}`);
  }

  // Crear nueva persona
  create(person: Omit<Person, 'personId'>): Observable<Person> {
    return this.http.post<Person>(this.apiUrl, person);
  }

  // Actualizar persona
  update(id: number, person: Partial<Person>): Observable<Person> {
    return this.http.put<Person>(`${this.apiUrl}/${id}`, person);
  }

  // Eliminar persona
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
