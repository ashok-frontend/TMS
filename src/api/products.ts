import { request } from './client'
import type { Product, ProductInput } from '../types/product'

export const productsApi = {
  list: (signal?: AbortSignal) => request<Product[]>('/products', { signal }),

  create: (data: ProductInput) =>
    request<Product>('/products', { method: 'POST', body: JSON.stringify(data) }),

  update: (id: string, data: ProductInput) =>
    request<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  remove: (id: string) => request<void>(`/products/${id}`, { method: 'DELETE' }),
}