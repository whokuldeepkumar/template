import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-velvet-boutique-01', standalone: true, imports: [CommonModule], templateUrl: './velvet-boutique-01.component.html', styleUrl: './velvet-boutique-01.component.scss' })
export class VelvetBoutique01Component {
  collections = [
    { name: 'Summer Bloom', items: 24, icon: '🌸', tag: 'New Arrival' },
    { name: 'Evening Glam', items: 18, icon: '✨', tag: 'Bestseller' },
    { name: 'Casual Chic', items: 32, icon: '👗', tag: 'Sale' },
    { name: 'Bridal Edit', items: 15, icon: '💍', tag: 'Exclusive' },
  ];
  categories = ['Dresses', 'Tops', 'Bottoms', 'Accessories', 'Footwear', 'Bags'];
}
