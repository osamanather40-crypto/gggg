
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export interface OrderItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
}

export interface RestaurantConfig {
  name: string;
  logo?: string;
}

export enum View {
  POS = 'POS',
  MENU = 'MENU',
  SALES = 'SALES',
  SETTINGS = 'SETTINGS'
}

export interface DailySales {
  date: string;
  total: number;
}
