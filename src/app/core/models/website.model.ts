export interface Website {
  id: number;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  logo: string;
  description: string;
  preview: string;
  component: string;
  tags: string[];
  colorTheme: string;
  featured?: boolean;
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  gradient: string;
  count?: number;
}
