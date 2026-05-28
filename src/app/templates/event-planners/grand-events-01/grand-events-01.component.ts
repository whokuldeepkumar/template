import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-grand-events-01', standalone: true, imports: [CommonModule], templateUrl: './grand-events-01.component.html', styleUrl: './grand-events-01.component.scss' })
export class GrandEvents01Component {
  packages = [
    { name: 'Silver', price: '₹1.5L', events: ['Decoration', 'Catering (50 pax)', 'Photography', 'DJ'], color: '#adb5bd' },
    { name: 'Gold', price: '₹3.5L', events: ['All Silver', 'Venue Booking', 'Catering (150 pax)', 'Videography', 'Flowers'], color: '#ffd700', popular: true },
    { name: 'Platinum', price: '₹7.5L', events: ['All Gold', 'Destination Event', 'Celebrity Anchor', 'Live Band', 'Honeymoon Suite'], color: '#e5e4e2' },
  ];
  eventTypes = ['💍 Weddings', '🎂 Birthdays', '🏢 Corporate', '🎓 Graduations', '🎊 Anniversaries', '🎉 Parties'];
}
