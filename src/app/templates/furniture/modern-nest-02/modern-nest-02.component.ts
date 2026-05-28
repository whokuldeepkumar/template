import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-modern-nest-02', standalone: true, imports: [CommonModule], templateUrl: './modern-nest-02.component.html', styleUrl: './modern-nest-02.component.scss' })
export class ModernNest02Component {
  collections = ['Living', 'Bedroom', 'Outdoor', 'Kids', 'Storage', 'Lighting'];
  featured = [
    { name: 'Nordic Sofa', price: '₹52,000', tag: 'New', icon: '🛋️' },
    { name: 'Floating Shelf', price: '₹8,500', tag: 'Bestseller', icon: '📚' },
    { name: 'Linen Bed Frame', price: '₹42,000', tag: 'Sale', icon: '🛏️' },
    { name: 'Pendant Light', price: '₹6,200', tag: 'New', icon: '💡' },
  ];
}
