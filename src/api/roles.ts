import { request } from './client'

export interface Role {
  id: number
  name: string
}

export const rolesApi = {
  list: (signal?: AbortSignal) => request<Role[]>('/roles', { signal }),
}