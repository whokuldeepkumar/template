import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prime-tax-02',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prime-tax-02.component.html',
  styleUrl: './prime-tax-02.component.scss'
})
export class PrimeTax02Component {
  plans = [
    { name: 'Starter', price: '₹4,999', period: '/year', features: ['ITR Filing', 'GST Registration', 'Email Support', '1 Consultation'], popular: false },
    { name: 'Business', price: '₹14,999', period: '/year', features: ['All Starter', 'Audit Services', 'TDS Filing', 'Quarterly Review', 'Priority Support'], popular: true },
    { name: 'Enterprise', price: '₹39,999', period: '/year', features: ['All Business', 'CFO Advisory', 'Company Secretarial', 'Unlimited Consultations', 'Dedicated Manager'], popular: false },
  ];
  timeline = [
    { year: '2005', event: 'Founded in Delhi with 3 partners' },
    { year: '2010', event: 'Expanded to 5 cities across India' },
    { year: '2015', event: 'Launched digital tax filing platform' },
    { year: '2020', event: 'Served 1000+ corporate clients' },
    { year: '2024', event: 'Pan-India presence with 200+ professionals' },
  ];
}
