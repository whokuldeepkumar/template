import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Website } from '../../../core/models/website.model';

@Component({
  selector: 'app-website-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './website-card.component.html',
  styleUrl: './website-card.component.scss'
})
export class WebsiteCardComponent {
  @Input({ required: true }) website!: Website;
}
