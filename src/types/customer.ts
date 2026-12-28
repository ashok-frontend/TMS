export type CustomerType = 'Retail' | 'Wholesale'
export type CustomerStatus = 'Active' | 'Inactive'

export interface CustomerInput {
  name: string
  phone: string
  alternatePhone: string
  email: string
  type: CustomerType
  gstin: string
  address: string
  city: string
  outstanding: number // amount the customer owes, in ₹
  status: CustomerStatus
}

export interface Customer extends CustomerInput {
  id: number
}

// Form values: number inputs are held as strings
export type CustomerDraft = Omit<CustomerInput, 'outstanding'> & { outstanding: string }