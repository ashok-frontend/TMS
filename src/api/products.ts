import { request } from './client'

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  status: 'Active' | 'Draft'
}

export type ProductInput = Omit<Product, 'id'>

export const productsApi = {
  list: (signal?: AbortSignal) => request<Product[]>('/products', { signal }),

  create: (data: ProductInput) =>
    request<Product>('/products', { method: 'POST', body: JSON.stringify(data) }),

  update: (id: string, data: ProductInput) =>
    request<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  remove: (id: string) => request<void>(`/products/${id}`, { method: 'DELETE' }),
}