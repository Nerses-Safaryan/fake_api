export type Rating = {
  rate: number;
  count: number;
}

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: Rating;
}

export type ProductContextType = {
  products: Product[];
  loading: boolean;
  error: string | null;
  orders: Order[],
  handleAddToCart: (product: Product) => void;
  handleIncrease: (id: number) => void,
  handleDecrease: (id: number) => void,
  handleRemove: (id: number) => void,
  clearCart: () => void;
}


export type Order = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: Rating;
  quantity: number;
}

export type ProductPageParams = {
  params: Promise<{ id: string }>
}