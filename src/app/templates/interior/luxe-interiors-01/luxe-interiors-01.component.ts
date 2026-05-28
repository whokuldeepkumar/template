import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-luxe-interiors-01',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './luxe-interiors-01.component.html',
  styleUrl: './luxe-interiors-01.component.scss'
})
export class LuxeInteriors01Component {
  projects = [
    { name: 'The Sharma Residence', type: 'Residential', area: '3200 sqft', icon: '🏠' },
    { name: 'Azure Corporate HQ', type: 'Commercial', area: '8500 sqft', icon: '🏢' },
    { name: 'The Patel Villa', type: 'Luxury Villa', area: '5600 sqft', icon: '🏡' },
    { name: 'Bloom Boutique Hotel', type: 'Hospitality', area: '12000 sqft', icon: '🏨' },
    { name: 'Zen Wellness Studio', type: 'Wellness', area: '2400 sqft', icon: '🧘' },
    { name: 'The Rooftop Café', type: 'F&B', area: '1800 sqft', icon: '☕' },
  ];
  services = ['Residential Design', 'Commercial Spaces', 'Turnkey Projects', '3D Visualization', 'Furniture Sourcing', 'Project Management'];
}
