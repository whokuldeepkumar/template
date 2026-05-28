import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-fixitpro-01', standalone: true, imports: [CommonModule], templateUrl: './fixitpro-01.component.html', styleUrl: './fixitpro-01.component.scss' })
export class FixItPro01Component {
  services = [
    { icon: '🔧', name: 'Plumbing', price: 'From ₹299', desc: 'Leaks, pipe repairs, installations' },
    { icon: '⚡', name: 'Electrical', price: 'From ₹399', desc: 'Wiring, switches, appliance repair' },
    { icon: '❄️', name: 'AC Service', price: 'From ₹499', desc: 'Cleaning, gas refill, repair' },
    { icon: '🪟', name: 'Carpentry', price: 'From ₹349', desc: 'Furniture repair, door fixing' },
    { icon: '🎨', name: 'Painting', price: 'From ₹8/sqft', desc: 'Interior and exterior painting' },
    { icon: '🧹', name: 'Deep Cleaning', price: 'From ₹1,499', desc: 'Full home deep cleaning service' },
  ];
  technicians = [
    { name: 'Ramesh Kumar', skill: 'Plumber', rating: '4.9', jobs: 450, icon: '🔧' },
    { name: 'Suresh Patel', skill: 'Electrician', rating: '4.8', jobs: 380, icon: '⚡' },
    { name: 'Mahesh Singh', skill: 'AC Technician', rating: '4.9', jobs: 520, icon: '❄️' },
  ];
}
