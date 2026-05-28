import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-woodcraft-01', standalone: true, imports: [CommonModule], templateUrl: './woodcraft-01.component.html', styleUrl: './woodcraft-01.component.scss' })
export class Woodcraft01Component {
  categories = [
    { name: 'Living Room', icon: '🛋️', count: 45 },
    { name: 'Bedroom', icon: '🛏️', count: 32 },
    { name: 'Dining', icon: '🍽️', count: 28 },
    { name: 'Office', icon: '💼', count: 20 },
  ];
  products = [
    { name: 'Teak Wood Sofa', price: '₹45,000', material: 'Teak', icon: '🛋️' },
    { name: 'King Size Bed', price: '₹65,000', material: 'Sheesham', icon: '🛏️' },
    { name: 'Dining Table Set', price: '₹38,000', material: 'Mango Wood', icon: '🍽️' },
    { name: 'Study Desk', price: '₹18,000', material: 'Oak', icon: '🖥️' },
    { name: 'Wardrobe', price: '₹55,000', material: 'Teak', icon: '🚪' },
    { name: 'Coffee Table', price: '₹12,000', material: 'Walnut', icon: '☕' },
  ];
}
