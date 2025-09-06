import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, ObservableNotification } from 'rxjs';
import { Order } from '../models/order.model';


@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http//localhost:5065/api/order';

  constructor(private http: HttpClient) {}
  //Obtener todas las ordenes
  getAll(): Observable<Order[]>{
    return this.http.get<Order[]>(this.apiUrl);
  }
  // Obtener una orden por ID
  getById(id: number): Observable<Order> {
      return this.http.get<Order>(`${this.apiUrl}/${id}`);
   }
   //Crear nueva orden 
  create(order: Order): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, order);
  }
}
