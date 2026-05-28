import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-luxury-hotel-01',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './luxury-hotel-01.component.html',
  styleUrl: './luxury-hotel-01.component.scss'
})
export class LuxuryHotel01Component {
  rooms = [
    { name: 'Deluxe Suite', price: '₹12,000', size: '45 sqm', icon: '🛏️', features: ['King Bed', 'Ocean View', 'Jacuzzi'] },
    { name: 'Royal Suite', price: '₹22,000', size: '80 sqm', icon: '👑', features: ['2 Bedrooms', 'Private Pool', 'Butler'] },
    { name: 'Garden Villa', price: '₹18,000', size: '120 sqm', icon: '🌿', features: ['Private Garden', 'Plunge Pool', 'Kitchen'] },
  ];
  amenities = ['🍽️ Fine Dining', '🏊 Infinity Pool', '💆 Luxury Spa', '🎾 Tennis Court', '🏋️ Fitness Center', '🚗 Valet Parking'];
  testimonials = [
    { name: 'Priya Sharma', text: 'Absolutely breathtaking experience. The service was impeccable.', rating: 5 },
    { name: 'Rahul Mehta', text: 'Best resort stay of my life. Will definitely return.', rating: 5 },
    { name: 'Anita Patel', text: 'The spa and dining were world-class. Highly recommended!', rating: 5 },
  ];
}
