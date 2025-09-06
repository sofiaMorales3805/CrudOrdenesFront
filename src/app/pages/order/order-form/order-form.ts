import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { OrderService } from '../../../services/order.service';
import { Person } from '../../../models/person.model';
import { Item } from '../../../models/item.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.html',
  styleUrls: ['./order-form.css']
})
export class OrderForm implements OnInit{
  orderForm!: FormGroup;
  persons: Person[] = [];
  items: Item[] = [];

  constructor(private fb: FormBuilder, private orderService: OrderService, private http: HttpClient) {}

  ngOnInit(): void {
    this.orderForm = this.fb.group({
      personId: ['', Validators.required],
      details: this.fb.array([])
  });

    // cargar personas e items desde backend
    this.http.get<Person[]>('http://localhost:5065/api/Person').subscribe(data => this.persons = data);
    this.http.get<Item[]>('http://localhost:5065/api/Item').subscribe(data => this.items = data);
  }

  get details(): FormArray {
    return this.orderForm.get('details') as FormArray;
  }

  addDetail() {
    const detail = this.fb.group({
      itemId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
    this.details.push(detail);
  }

  removeDetail(index: number) {
    this.details.removeAt(index);
  }

  submit() {
    if (this.orderForm.valid) {
      this.orderService.create(this.orderForm.value).subscribe(res => {
        console.log('Orden creada:', res);
        alert('Orden creada con éxito');
        this.orderForm.reset();
        this.details.clear();
      });
    }
  }
}
