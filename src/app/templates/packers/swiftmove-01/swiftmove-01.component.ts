import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-swiftmove-01', standalone: true, imports: [CommonModule], templateUrl: './swiftmove-01.component.html', styleUrl: './swiftmove-01.component.scss' })
export class SwiftMove01Component {
  services = [
    { icon: '🏠', name: 'Home Shifting', desc: 'Complete household relocation with packing and unpacking.' },
    { icon: '🏢', name: 'Office Relocation', desc: 'Minimal downtime office moves with IT equipment handling.' },
    { icon: '🚗', name: 'Vehicle Transport', desc: 'Safe car and bike transportation across India.' },
    { icon: '📦', name: 'Storage Solutions', desc: 'Secure warehouse storage for short and long term.' },
  ];
  steps = [
    { num: '01', title: 'Get Quote', desc: 'Fill our form and get instant pricing' },
    { num: '02', title: 'Schedule', desc: 'Pick your preferred moving date' },
    { num: '03', title: 'Pack & Move', desc: 'Our team handles everything' },
    { num: '04', title: 'Settle In', desc: 'Unpacking and setup at new location' },
  ];
}
