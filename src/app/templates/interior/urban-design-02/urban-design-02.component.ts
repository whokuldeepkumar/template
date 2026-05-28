import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-urban-design-02',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './urban-design-02.component.html',
  styleUrl: './urban-design-02.component.scss'
})
export class UrbanDesign02Component {
  styles = ['Industrial Loft', 'Minimalist Modern', 'Bohemian Chic', 'Scandinavian', 'Art Deco', 'Japandi'];
  works = [
    { title: 'Dark Loft Apartment', city: 'Mumbai', icon: '🏙️' },
    { title: 'Neon Office Space', city: 'Bangalore', icon: '💡' },
    { title: 'Industrial Café', city: 'Delhi', icon: '☕' },
    { title: 'Penthouse Suite', city: 'Hyderabad', icon: '🌆' },
  ];
}
