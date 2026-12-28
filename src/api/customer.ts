import type { Customer, CustomerInput } from '../types/customer'

// Adjust to match api/employee.ts (base URL, auth headers, shared client)
const BASE = '/api/customers'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...init })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return (res.status === 204 ? undefined : await res.json()) as T
}

export const customersApi = {
  list: (signal?: AbortSignal) => request<Customer[]>(BASE, { signal }),
  create: (input: CustomerInput) =>
    request<Customer>(BASE, { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: CustomerInput) =>
    request<Customer>(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`${BASE}/${id}`, { method: 'DELETE' }),
}