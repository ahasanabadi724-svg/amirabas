export type Product = {
  id: string;
  title: string;
  category: string;
  city: string;
  price: string;
  unit: string;
  seller: string;
  verified: boolean;
  minOrder: string;
  image: string;
  tags: string[];
};

export type Stat = {
  label: string;
  value: string;
};
