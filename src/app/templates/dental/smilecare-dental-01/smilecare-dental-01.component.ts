import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-smilecare-dental-01',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './smilecare-dental-01.component.html',
  styleUrl: './smilecare-dental-01.component.scss'
})
export class SmilecareDental01Component {
  services = [
    { icon: '🦷', name: 'General Dentistry', desc: 'Routine checkups, cleanings and preventive care.' },
    { icon: '✨', name: 'Teeth Whitening', desc: 'Professional whitening for a brighter smile.' },
    { icon: '🔧', name: 'Orthodontics', desc: 'Braces and aligners for perfect alignment.' },
    { icon: '🦴', name: 'Dental Implants', desc: 'Permanent solutions for missing teeth.' },
    { icon: '👶', name: 'Pediatric Dentistry', desc: 'Gentle care for children of all ages.' },
    { icon: '🎭', name: 'Cosmetic Dentistry', desc: 'Veneers, bonding and smile makeovers.' },
  ];
  team = [
    { name: 'Dr. Priya Nair', role: 'Chief Dentist', exp: '15 years' },
    { name: 'Dr. Arjun Mehta', role: 'Orthodontist', exp: '10 years' },
    { name: 'Dr. Sneha Rao', role: 'Pediatric Dentist', exp: '8 years' },
  ];
}
