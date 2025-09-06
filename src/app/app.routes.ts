import { Routes } from '@angular/router';
import { OrderList } from './pages/order/order-list/order-list'; 
import { PersonList } from './pages/person/person-list/person-list';
import { Navbar } from './layout/navbar/navbar';

export const routes: Routes = [
    {
        path: '',
        component: Navbar, 
        children: [
            { path: '', redirectTo: 'persons', pathMatch: 'full' },
            { path: 'orders', component: OrderList },
            { path: 'persons', component: PersonList }
        ]
    }
];
