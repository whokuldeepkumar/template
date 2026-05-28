import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-blueprint-studio-02', standalone: true, imports: [CommonModule], templateUrl: './blueprint-studio-02.component.html', styleUrl: './blueprint-studio-02.component.scss' })
export class BlueprintStudio02Component {
  services = ['Urban Planning', 'Sustainable Design', 'Interior Architecture', 'Landscape Design', 'Renovation', 'Consultation'];
  team = [
    { name: 'Ar. Vikram Singh', role: 'Principal Architect', icon: '👨‍💼' },
    { name: 'Ar. Meera Joshi', role: 'Design Lead', icon: '👩‍💼' },
    { name: 'Ar. Rohan Das', role: 'Project Architect', icon: '👨‍💼' },
  ];
}
