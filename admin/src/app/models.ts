export interface Post {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  cover_image_url?: string;
  category?: string;
  published: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Service {
  id?: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SiteSetting {
  id?: string;
  key: string;
  value: string;
  createdAt?: Date;
  updatedAt?: Date;
}
