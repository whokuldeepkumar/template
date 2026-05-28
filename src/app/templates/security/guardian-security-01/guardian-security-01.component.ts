import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-guardian-security-01', standalone: true, imports: [CommonModule], templateUrl: './guardian-security-01.component.html', styleUrl: './guardian-security-01.component.scss' })
export class GuardianSecurity01Component {
  services = [
    { icon: '👮', name: 'Armed Guards', desc: 'Trained armed security personnel for high-risk locations.' },
    { icon: '📹', name: 'CCTV Surveillance', desc: '24/7 monitoring with advanced camera systems.' },
    { icon: '🏢', name: 'Corporate Security', desc: 'Comprehensive security solutions for offices and campuses.' },
    { icon: '🏠', name: 'Residential Security', desc: 'Gated community and residential complex protection.' },
    { icon: '🚗', name: 'Mobile Patrol', desc: 'Regular patrol services for large premises.' },
    { icon: '🔐', name: 'Access Control', desc: 'Biometric and card-based access management systems.' },
  ];
  clients = ['Tata Group', 'Infosys', 'DLF', 'Godrej', 'Reliance', 'HDFC Bank'];
}
