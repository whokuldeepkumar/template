import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TemplateService } from '../../core/services/template.service';
import { Category, Website } from '../../core/models/website.model';
import { CategoryCardComponent } from '../../shared/components/category-card/category-card.component';
import { WebsiteCardComponent } from '../../shared/components/website-card/website-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, CategoryCardComponent, WebsiteCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  categories = signal<Category[]>([]);
  featured = signal<Website[]>([]);
  searchQuery = signal('');
  stats = [
    { value: '28+', label: 'Templates' },
    { value: '14', label: 'Categories' },
    { value: '100%', label: 'Responsive' },
    { value: 'Free', label: 'To Use' },
  ];

  constructor(private templateService: TemplateService) {}

  ngOnInit() {
    this.templateService.getCategories().subscribe(cats => this.categories.set(cats));
    this.templateService.getFeatured().subscribe(f => this.featured.set(f));
  }

  onSearch(query: string) {
    this.searchQuery.set(query);
  }
}
