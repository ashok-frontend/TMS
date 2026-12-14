import { request } from './client'

export interface Category {
  id: number
  name: string
}

export const categoriesApi = {
  list: (signal?: AbortSignal) => request<Category[]>('/categories', { signal }),
}