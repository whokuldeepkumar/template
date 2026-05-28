import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-moto-hub-02', standalone: true, imports: [CommonModule], templateUrl: './moto-hub-02.component.html', styleUrl: './moto-hub-02.component.scss' })
export class MotoHub02Component {
  bikes = [
    { name: 'Royal Enfield Meteor', cc: '350cc', price: '₹2.1L', type: 'Cruiser', icon: '🏍️' },
    { name: 'KTM Duke 390', cc: '390cc', price: '₹3.2L', type: 'Naked', icon: '🏍️' },
    { name: 'Bajaj Pulsar NS200', cc: '200cc', price: '₹1.4L', type: 'Sports', icon: '🏍️' },
    { name: 'Honda CB500F', cc: '500cc', price: '₹5.5L', type: 'Naked', icon: '🏍️' },
  ];
  services = ['Test Rides', 'Finance', 'Insurance', 'Accessories', 'Service', 'Exchange'];
}
