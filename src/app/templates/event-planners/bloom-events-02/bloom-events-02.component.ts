import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-bloom-events-02', standalone: true, imports: [CommonModule], templateUrl: './bloom-events-02.component.html', styleUrl: './bloom-events-02.component.scss' })
export class BloomEvents02Component {
  services = [
    { icon: '💍', name: 'Wedding Planning', desc: 'Complete wedding management from engagement to reception.' },
    { icon: '🌸', name: 'Floral Design', desc: 'Stunning floral arrangements and décor for every occasion.' },
    { icon: '📸', name: 'Photography', desc: 'Professional photography and videography packages.' },
    { icon: '🍽️', name: 'Catering', desc: 'Gourmet catering with customized menus for all events.' },
  ];
  testimonials = [
    { name: 'Ananya & Rohan', text: 'Bloom Events made our wedding absolutely magical. Every detail was perfect!', event: 'Wedding' },
    { name: 'Priya Kapoor', text: 'The floral arrangements were breathtaking. Highly recommend!', event: 'Birthday' },
  ];
}
