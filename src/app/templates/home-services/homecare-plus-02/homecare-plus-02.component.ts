import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-homecare-plus-02', standalone: true, imports: [CommonModule], templateUrl: './homecare-plus-02.component.html', styleUrl: './homecare-plus-02.component.scss' })
export class HomeCare02Component {
  plans = [
    { name: 'Basic', price: '₹999/mo', services: ['2 Cleaning Sessions', 'Plumbing Support', 'Email Support'] },
    { name: 'Standard', price: '₹2,499/mo', services: ['4 Cleaning Sessions', 'All Repairs', 'AC Service', 'Priority Support'], popular: true },
    { name: 'Premium', price: '₹4,999/mo', services: ['Unlimited Cleaning', 'All Services', 'Dedicated Manager', '24/7 Support'] },
  ];
  services = ['🧹 Cleaning', '🔧 Plumbing', '⚡ Electrical', '❄️ AC Service', '🎨 Painting', '🪟 Carpentry', '🐛 Pest Control', '🌿 Gardening'];
}
