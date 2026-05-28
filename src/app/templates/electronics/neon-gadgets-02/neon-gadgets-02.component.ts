import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-neon-gadgets-02', standalone: true, imports: [CommonModule], templateUrl: './neon-gadgets-02.component.html', styleUrl: './neon-gadgets-02.component.scss' })
export class NeonGadgets02Component {
  flashDeals = [
    { name: 'OnePlus 12', price: '₹64,999', off: '20%', icon: '📱', timer: '02:45:30' },
    { name: 'ASUS ROG Phone', price: '₹89,999', off: '15%', icon: '🎮', timer: '04:12:00' },
    { name: 'DJI Mini 4 Pro', price: '₹74,900', off: '10%', icon: '🚁', timer: '01:30:00' },
  ];
  brands = ['Apple', 'Samsung', 'OnePlus', 'Sony', 'ASUS', 'Xiaomi', 'Realme', 'Oppo'];
}
