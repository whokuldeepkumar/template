import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Breadcrumb { label: string; link?: string; }

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss'
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() breadcrumbs: Breadcrumb[] = [];
  @Input() gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
}
