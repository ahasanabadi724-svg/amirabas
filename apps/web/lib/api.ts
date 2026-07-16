import { products as fallbackProducts, requests as fallbackRequests, stats as fallbackStats } from './mock-data';
import type { BuyingRequest, Product, Stat } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function getProducts(): Promise<Product[]> {
  return getJson<Product[]>('/catalog/products', fallbackProducts);
}

export function getRequests(): Promise<BuyingRequest[]> {
  return getJson<BuyingRequest[]>('/leads/requests', fallbackRequests);
}

export function getStats(): Promise<Stat[]> {
  return getJson<Stat[]>('/catalog/stats', fallbackStats);
}
