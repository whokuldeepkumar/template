import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-safeshift-02', standalone: true, imports: [CommonModule], templateUrl: './safeshift-02.component.html', styleUrl: './safeshift-02.component.scss' })
export class SafeShift02Component {
  plans = [
    { name: 'Local Move', price: '₹5,999', desc: 'Within same city', features: ['Packing', 'Loading', 'Transport', 'Unloading'] },
    { name: 'Intercity', price: '₹14,999', desc: 'Between cities', features: ['All Local', 'Insurance', 'GPS Tracking', 'Storage 7 days'], popular: true },
    { name: 'International', price: '₹49,999', desc: 'Overseas relocation', features: ['All Intercity', 'Customs Clearance', 'Door-to-Door', 'Dedicated Manager'] },
  ];
  counters = [
    { value: '50,000+', label: 'Successful Moves' },
    { value: '200+', label: 'Cities Covered' },
    { value: '15+', label: 'Years Experience' },
    { value: '4.9★', label: 'Average Rating' },
  ];
}
