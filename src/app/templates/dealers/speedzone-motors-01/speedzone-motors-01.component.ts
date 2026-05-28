import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-speedzone-motors-01', standalone: true, imports: [CommonModule], templateUrl: './speedzone-motors-01.component.html', styleUrl: './speedzone-motors-01.component.scss' })
export class SpeedZoneMotors01Component {
  vehicles = [
    { name: 'Maruti Swift', type: 'Hatchback', price: '₹6.5L', fuel: 'Petrol', icon: '🚗', badge: 'Popular' },
    { name: 'Hyundai Creta', type: 'SUV', price: '₹11.2L', fuel: 'Diesel', icon: '🚙', badge: 'Bestseller' },
    { name: 'Tata Nexon EV', type: 'Electric SUV', price: '₹14.8L', fuel: 'Electric', icon: '⚡', badge: 'New' },
    { name: 'Honda City', type: 'Sedan', price: '₹12.5L', fuel: 'Petrol', icon: '🚘', badge: '' },
    { name: 'Mahindra Thar', type: '4x4 SUV', price: '₹16.9L', fuel: 'Diesel', icon: '🛻', badge: 'Hot' },
    { name: 'Kia Seltos', type: 'SUV', price: '₹10.9L', fuel: 'Petrol', icon: '🚙', badge: '' },
  ];
  brands = ['Maruti', 'Hyundai', 'Tata', 'Honda', 'Mahindra', 'Kia', 'Toyota', 'Ford'];
}
