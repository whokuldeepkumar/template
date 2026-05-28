import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ocean-resort-02',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ocean-resort-02.component.html',
  styleUrl: './ocean-resort-02.component.scss'
})
export class OceanResort02Component {
  packages = [
    { name: 'Sunrise Escape', nights: 2, price: '₹8,500', perks: ['Breakfast', 'Beach Access', 'Welcome Drink'] },
    { name: 'Ocean Bliss', nights: 4, price: '₹16,000', perks: ['All Meals', 'Snorkeling', 'Spa Session', 'Airport Transfer'] },
    { name: 'Paradise Week', nights: 7, price: '₹28,000', perks: ['All Inclusive', 'Water Sports', 'Sunset Cruise', 'Private Chef'] },
  ];
  activities = ['🤿 Snorkeling', '🏄 Surfing', '⛵ Sailing', '🎣 Fishing', '🧘 Yoga', '🍹 Beach Bar'];
}
