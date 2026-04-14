export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Men' | 'Women' | 'Kids' | 'For You';
  image: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  discount?: number;
  description?: string;
  deliveryTime?: string;
}

export type Category = 'For You' | 'Men' | 'Women' | 'Kids';
