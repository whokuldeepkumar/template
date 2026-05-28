import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-chic-studio-02', standalone: true, imports: [CommonModule], templateUrl: './chic-studio-02.component.html', styleUrl: './chic-studio-02.component.scss' })
export class ChicStudio02Component {
  lookbook = [
    { season: 'SS 2024', theme: 'Desert Rose', icon: '🌹' },
    { season: 'AW 2024', theme: 'Midnight Noir', icon: '🖤' },
    { season: 'Resort 2024', theme: 'Azure Dreams', icon: '💙' },
  ];
  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
}
