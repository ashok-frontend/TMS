export type ProductStatus = 'Active' | 'Draft'

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  status: ProductStatus
}

export type ProductInput = Omit<Product, 'id'>

// Form values are strings while the user is typing
export type ProductDraft = Omit<ProductInput, 'price' | 'stock'> & {
  price: string
  stock: string
}