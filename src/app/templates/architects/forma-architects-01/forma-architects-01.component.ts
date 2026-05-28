import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-forma-architects-01', standalone: true, imports: [CommonModule], templateUrl: './forma-architects-01.component.html', styleUrl: './forma-architects-01.component.scss' })
export class FormaArchitects01Component {
  projects = [
    { name: 'The Monolith Tower', type: 'Commercial', year: '2023', icon: '🏢' },
    { name: 'Zen Residence', type: 'Residential', year: '2023', icon: '🏠' },
    { name: 'Cultural Arts Center', type: 'Public', year: '2022', icon: '🎭' },
    { name: 'Skyline Bridge', type: 'Infrastructure', year: '2022', icon: '🌉' },
    { name: 'The Glass Pavilion', type: 'Commercial', year: '2021', icon: '🏛️' },
    { name: 'Mountain Retreat', type: 'Residential', year: '2021', icon: '⛰️' },
  ];
}
