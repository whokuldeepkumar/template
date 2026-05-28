import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { Website, Category } from '../models/website.model';

export const CATEGORIES: Category[] = [
  { name: 'Hotels / Resorts', slug: 'hotels-resorts', icon: '🏨', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: 'Dental Clinics', slug: 'dental-clinics', icon: '🦷', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'CA / Accounting', slug: 'ca-accounting', icon: '📊', gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' },
  { name: 'Interior Designers', slug: 'interior-designers', icon: '🛋️', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: 'Architects', slug: 'architects', icon: '🏛️', gradient: 'linear-gradient(135deg, #4e4e4e 0%, #1a1a1a 100%)' },
  { name: 'Event Planners', slug: 'event-planners', icon: '🎉', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'Furniture Stores', slug: 'furniture-stores', icon: '🪑', gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
  { name: 'Boutique / Fashion', slug: 'boutique-fashion', icon: '👗', gradient: 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)' },
  { name: 'Bike / Car Dealers', slug: 'bike-car-dealers', icon: '🚗', gradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)' },
  { name: 'Electronics Shops', slug: 'electronics-shops', icon: '💻', gradient: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' },
  { name: 'Schools / Daycare', slug: 'schools-daycare', icon: '🏫', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { name: 'Security Agencies', slug: 'security-agencies', icon: '🛡️', gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)' },
  { name: 'Packers & Movers', slug: 'packers-movers', icon: '📦', gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)' },
  { name: 'Home Services', slug: 'home-services', icon: '🔧', gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' },
];

@Injectable({ providedIn: 'root' })
export class TemplateService {
  private websites$: Observable<Website[]>;

  constructor(private http: HttpClient) {
    this.websites$ = this.http.get<Website[]>('assets/data/websites.json').pipe(shareReplay(1));
  }

  getAll(): Observable<Website[]> {
    return this.websites$;
  }

  getCategories(): Observable<Category[]> {
    return this.websites$.pipe(
      map(websites => {
        return CATEGORIES.map(cat => ({
          ...cat,
          count: websites.filter(w => w.categorySlug === cat.slug).length
        }));
      })
    );
  }

  getByCategory(slug: string): Observable<Website[]> {
    return this.websites$.pipe(
      map(websites => websites.filter(w => w.categorySlug === slug))
    );
  }

  getBySlug(slug: string): Observable<Website | undefined> {
    return this.websites$.pipe(
      map(websites => websites.find(w => w.slug === slug))
    );
  }

  getFeatured(): Observable<Website[]> {
    return this.websites$.pipe(
      map(websites => websites.filter(w => w.featured))
    );
  }
}
