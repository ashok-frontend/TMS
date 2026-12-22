export type EmployeeStatus = 'Active' | 'Inactive'

export interface Employee {
  id: string
  name: string
  email: string
  department: string
  designation: string
  salary: number
  status: EmployeeStatus
}

export type EmployeeInput = Omit<Employee, 'id'>

// Form values are strings while the user is typing
export type EmployeeDraft = Omit<EmployeeInput, 'salary' | 'status'> & {
  salary: string
  status: EmployeeStatus
}