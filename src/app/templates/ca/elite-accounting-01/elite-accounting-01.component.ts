import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-elite-accounting-01',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './elite-accounting-01.component.html',
  styleUrl: './elite-accounting-01.component.scss'
})
export class EliteAccounting01Component {
  services = [
    { icon: '📊', name: 'Tax Planning', desc: 'Strategic tax planning to minimize liability and maximize savings.' },
    { icon: '📋', name: 'Audit & Assurance', desc: 'Comprehensive audit services ensuring compliance and accuracy.' },
    { icon: '💼', name: 'Business Advisory', desc: 'Expert guidance for business growth and financial decisions.' },
    { icon: '📈', name: 'Investment Planning', desc: 'Smart investment strategies for long-term wealth creation.' },
    { icon: '🏢', name: 'Company Registration', desc: 'End-to-end company formation and compliance services.' },
    { icon: '💰', name: 'GST Services', desc: 'Complete GST registration, filing and compliance management.' },
  ];
  stats = [
    { value: '500+', label: 'Clients Served' },
    { value: '20+', label: 'Years Experience' },
    { value: '₹50Cr+', label: 'Tax Saved' },
    { value: '99%', label: 'Client Retention' },
  ];
}
