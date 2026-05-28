import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bright-dental-02',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bright-dental-02.component.html',
  styleUrl: './bright-dental-02.component.scss'
})
export class BrightDental02Component {
  faqs = [
    { q: 'How often should I visit the dentist?', a: 'We recommend visiting every 6 months for routine checkups and cleanings.', open: false },
    { q: 'Is teeth whitening safe?', a: 'Yes, professional whitening is completely safe and effective when done by our experts.', open: false },
    { q: 'Do you offer payment plans?', a: 'Yes, we offer flexible EMI options and accept all major insurance plans.', open: false },
    { q: 'What age should children start dental visits?', a: 'Children should have their first dental visit by age 1 or when their first tooth appears.', open: false },
  ];
  services = ['Teeth Whitening', 'Dental Implants', 'Braces & Aligners', 'Root Canal', 'Veneers', 'Pediatric Care'];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
