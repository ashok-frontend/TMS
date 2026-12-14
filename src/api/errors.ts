import { ApiError } from './client'

export function getErrorMessage(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 401) return 'Your session has expired. Please sign in again.'
    if (err.status >= 500) return 'Server error. Please try again later.'
    return err.message
  }
  return 'Could not reach the server. Check your connection.'
}