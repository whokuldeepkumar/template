import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-brightminds-school-01', standalone: true, imports: [CommonModule], templateUrl: './brightminds-school-01.component.html', styleUrl: './brightminds-school-01.component.scss' })
export class BrightMindsSchool01Component {
  programs = [
    { name: 'Pre-Primary', age: 'Ages 3–5', icon: '🎨', desc: 'Play-based learning for early development' },
    { name: 'Primary School', age: 'Ages 6–11', icon: '📚', desc: 'Strong academic foundation with holistic growth' },
    { name: 'Middle School', age: 'Ages 12–14', icon: '🔬', desc: 'Critical thinking and STEM-focused curriculum' },
    { name: 'High School', age: 'Ages 15–17', icon: '🎓', desc: 'Board exam preparation and career guidance' },
  ];
  facilities = ['🏊 Swimming Pool', '⚽ Sports Ground', '🔬 Science Labs', '💻 Computer Lab', '📚 Library', '🎭 Auditorium'];
}
