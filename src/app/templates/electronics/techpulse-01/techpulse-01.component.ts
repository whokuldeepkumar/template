import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-techpulse-01', standalone: true, imports: [CommonModule], templateUrl: './techpulse-01.component.html', styleUrl: './techpulse-01.component.scss' })
export class TechPulse01Component {
  categories = [
    { name: 'Smartphones', icon: '📱', count: 120 },
    { name: 'Laptops', icon: '💻', count: 85 },
    { name: 'Tablets', icon: '📟', count: 45 },
    { name: 'Audio', icon: '🎧', count: 60 },
    { name: 'Cameras', icon: '📷', count: 38 },
    { name: 'Gaming', icon: '🎮', count: 72 },
  ];
  deals = [
    { name: 'iPhone 15 Pro', price: '₹1,29,900', original: '₹1,49,900', discount: '13%', icon: '📱' },
    { name: 'MacBook Air M3', price: '₹1,14,900', original: '₹1,34,900', discount: '15%', icon: '💻' },
    { name: 'Sony WH-1000XM5', price: '₹24,990', original: '₹34,990', discount: '29%', icon: '🎧' },
    { name: 'Samsung Galaxy Tab', price: '₹54,999', original: '₹64,999', discount: '15%', icon: '📟' },
  ];
}
