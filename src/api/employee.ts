import { request } from './client'
import type { Employee, EmployeeInput } from '../types/employee'

export const employeesApi = {
  list: (signal?: AbortSignal) => request<Employee[]>('/employees', { signal }),

  create: (data: EmployeeInput) =>
    request<Employee>('/employees', { method: 'POST', body: JSON.stringify(data) }),

  update: (id: string, data: EmployeeInput) =>
    request<Employee>(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  remove: (id: string) => request<void>(`/employees/${id}`, { method: 'DELETE' }),
}