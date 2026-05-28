import { Component, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TemplateService, CATEGORIES } from '../../core/services/template.service';
import { Website, Category } from '../../core/models/website.model';
import { WebsiteCardComponent } from '../../shared/components/website-card/website-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule, WebsiteCardComponent, PageHeaderComponent],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent implements OnInit {
  websites = signal<Website[]>([]);
  category = signal<Category | undefined>(undefined);
  searchQuery = signal('');
  sortBy = signal('default');

  filtered = computed(() => {
    let list = this.websites();
    const q = this.searchQuery().toLowerCase();
    if (q) list = list.filter(w => w.name.toLowerCase().includes(q) || w.description.toLowerCase().includes(q));
    if (this.sortBy() === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  });

  constructor(private route: ActivatedRoute, private templateService: TemplateService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const cat = CATEGORIES.find(c => c.slug === slug);
      this.category.set(cat);
      this.templateService.getByCategory(slug).subscribe(w => this.websites.set(w));
    });
  }
}
