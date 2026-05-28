import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-sunshine-daycare-02', standalone: true, imports: [CommonModule], templateUrl: './sunshine-daycare-02.component.html', styleUrl: './sunshine-daycare-02.component.scss' })
export class SunshineDaycare02Component {
  activities = [
    { name: 'Art & Craft', icon: '🎨', age: '2–6 years' },
    { name: 'Music & Dance', icon: '🎵', age: '2–6 years' },
    { name: 'Story Time', icon: '📖', age: '2–6 years' },
    { name: 'Outdoor Play', icon: '⛹️', age: '2–6 years' },
    { name: 'Yoga & Mindfulness', icon: '🧘', age: '4–6 years' },
    { name: 'STEM Basics', icon: '🔬', age: '4–6 years' },
  ];
  testimonials = [
    { parent: 'Kavya Reddy', child: 'Arjun, 4 years', text: 'My son loves going to Sunshine every day. The teachers are so caring!' },
    { parent: 'Meera Iyer', child: 'Priya, 3 years', text: 'Best daycare in the city. Safe, fun, and educational.' },
  ];
}
