import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-shieldforce-02', standalone: true, imports: [CommonModule], templateUrl: './shieldforce-02.component.html', styleUrl: './shieldforce-02.component.scss' })
export class ShieldForce02Component {
  packages = [
    { name: 'Basic', price: '₹15,000/mo', guards: 2, features: ['Day Shift Guards', 'Basic Reporting', 'Email Support'] },
    { name: 'Standard', price: '₹35,000/mo', guards: 5, features: ['24/7 Guards', 'CCTV Monitoring', 'Daily Reports', 'Phone Support'], popular: true },
    { name: 'Premium', price: '₹75,000/mo', guards: 12, features: ['Armed Guards', 'Full Surveillance', 'Incident Response', 'Dedicated Manager'], popular: false },
  ];
  stats = [
    { value: '1200+', label: 'Active Clients' },
    { value: '8000+', label: 'Security Personnel' },
    { value: '15', label: 'Cities' },
    { value: '0', label: 'Security Breaches' },
  ];
}
