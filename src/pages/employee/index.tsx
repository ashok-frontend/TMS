import { useCallback, useEffect, useState } from 'react'
import Icon from '../../components/Icon'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { getErrorMessage } from '../../api/errors'
import type { Employee, EmployeeDraft, EmployeeInput } from '../../types/employee'
import { employeesApi } from '../../api/employee'

const employeeSchema = Yup.object({
  name: Yup.string().trim().min(3, 'Enter at least 3 characters').required('Name is required'),
  email: Yup.string().trim().email('Enter a valid email').required('Email is required'),
  department: Yup.string().trim().required('Department is required'),
  designation: Yup.string().trim().required('Designation is required'),
  salary: Yup.string()
    .required('Salary is required')
    .test('salary', 'Salary must be 0 or more', (value) => Number(value) >= 0),
  status: Yup.string().oneOf(['Active', 'Inactive']).required('Status is required'),
})

const textFields = [
  { name: 'name', label: 'Full name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'department', label: 'Department', type: 'text' },
  { name: 'designation', label: 'Designation', type: 'text' },
  { name: 'salary', label: 'Salary', type: 'number' },
]

function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [pageError, setPageError] = useState('')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Employee | 'new' | null>(null) // null = closed

  const selected = editing === 'new' ? null : editing
  const initialValues: EmployeeDraft = {
    name: selected?.name ?? '',
    email: selected?.email ?? '',
    department: selected?.department ?? '',
    designation: selected?.designation ?? '',
    salary: selected ? String(selected.salary) : '',
    status: selected?.status ?? 'Active',
  }

  // GET
  const loadEmployees = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true)
    setPageError('')
    try {
      setEmployees(await employeesApi.list(signal))
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setPageError(getErrorMessage(err))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadEmployees(controller.signal)
    return () => controller.abort()
  }, [loadEmployees])

  const closeDrawer = useCallback(() => setEditing(null), [])

  // POST (new) / PUT (existing). Errors are shown by the form.
  const saveEmployee = async (input: EmployeeInput) => {
    if (selected) {
      const saved = await employeesApi.update(selected.id, input)
      setEmployees((current) => current.map((item) => (item.id === saved.id ? saved : item)))
    } else {
      const saved = await employeesApi.create(input)
      setEmployees((current) => [saved, ...current])
      setQuery('')
    }
    closeDrawer()
  }

  useEffect(() => {
    if (!editing) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [editing, closeDrawer])

  // DELETE
  const deleteEmployee = async (employee: Employee) => {
    if (!window.confirm(`Delete "${employee.name}"? This action cannot be undone.`)) return
    setPageError('')
    try {
      await employeesApi.remove(employee.id)
      setEmployees((current) => current.filter((item) => item.id !== employee.id))
    } catch {
      setPageError('Could not delete the employee. Please try again.')
    }
  }

  const filteredEmployees = employees.filter((e) =>
    [e.id, e.name, e.email, e.department, e.designation, e.status]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )

  return (
    <div className="dashboard-page products-page">
      <section className="page-heading" aria-labelledby="employees-title">
        <div>
          <p className="page-breadcrumb">
            Company <span aria-hidden="true">/</span> Employees
          </p>
          <h1 id="employees-title">Employees</h1>
        </div>
        <button className="product-add-button" type="button" onClick={() => setEditing('new')} disabled={isLoading}>
          Add employee
        </button>
      </section>

      <section className="dashboard-card product-card" aria-labelledby="employee-table-title">
        <header className="dashboard-card__header product-card__header">
          <div>
            <h2 id="employee-table-title">Employee directory</h2>
            <p>{employees.length} employees</p>
          </div>
          <label className="product-search">
            <span className="visually-hidden">Search employees</span>
            <input
              className="form-control"
              type="search"
              value={query}
              placeholder="Search employees..."
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        </header>
        <div className="product-table-wrap">
          <table className="table product-table align-middle">
            <thead>
              <tr>
                <th scope="col">Employee</th>
                <th scope="col">Department</th>
                <th scope="col">Designation</th>
                <th scope="col">Salary</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr><td className="product-empty" colSpan={6}>Loading employees...</td></tr>
              )}
              {pageError && (
                <tr>
                  <td className="product-empty" colSpan={6} role="alert">
                    {pageError}{' '}
                    <button type="button" onClick={() => loadEmployees()}>Retry</button>
                  </td>
                </tr>
              )}
              {!isLoading && filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="product-name">
                      <strong>{employee.name}</strong>
                      <span>{employee.email}</span>
                    </div>
                  </td>
                  <td>{employee.department}</td>
                  <td>{employee.designation}</td>
                  <td>₹{employee.salary.toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`product-status product-status--${employee.status === 'Active' ? 'active' : 'draft'}`}>
                      {employee.status}
                    </span>
                  </td>
                  <td>
                    <div className="product-row-actions">
                      <button className="product-icon-action" type="button" onClick={() => setEditing(employee)} aria-label={`Edit ${employee.name}`}>
                        <Icon name="edit" />
                      </button>
                      <button className="product-icon-action product-icon-action--delete" type="button" onClick={() => deleteEmployee(employee)} aria-label={`Delete ${employee.name}`}>
                        <Icon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!isLoading && !pageError && filteredEmployees.length === 0 && (
                <tr>
                  <td className="product-empty" colSpan={6}>
                    {query ? 'No employees match your search.' : 'No employees yet.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {editing && (
      <div
        className="product-drawer-backdrop"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeDrawer()
        }}
      >
        <section className="product-drawer" role="dialog" aria-modal="true" aria-labelledby="employee-drawer-title">
          <header className="product-drawer__header">
            <h2 id="employee-drawer-title">{selected ? 'Edit employee' : 'Add employee'}</h2>
            <button className="product-drawer__close" type="button" aria-label="Close employee form" onClick={closeDrawer}>
              <Icon name="close" />
            </button>
          </header>

          <Formik
            initialValues={initialValues}
            validationSchema={employeeSchema}
            onSubmit={async (values, { setStatus }) => {
              setStatus(undefined)
              try {
                await saveEmployee({
                  name: values.name.trim(),
                  email: values.email.trim(),
                  department: values.department.trim(),
                  designation: values.designation.trim(),
                  salary: Number(values.salary),
                  status: values.status,
                })
              } catch {
                setStatus('Could not save the employee. Please try again.')
              }
            }}
          >
            {({ isSubmitting, status }) => (
              <Form className="product-drawer__form" noValidate>
                {textFields.map(({ name, label, type }) => (
                  <label className="product-field" key={name}>
                    <span>{label}</span>
                    <Field className="form-control" name={name} type={type} />
                    <ErrorMessage name={name} component="small" className="product-form-error" />
                  </label>
                ))}
                <label className="product-field">
                  <span>Status</span>
                  <Field as="select" className="form-select" name="status">
                    <option>Active</option>
                    <option>Inactive</option>
                  </Field>
                </label>
                {status && <p className="product-form-error" role="alert">{status}</p>}
                <footer className="product-drawer__footer">
                  <button className="product-drawer__cancel" type="button" onClick={closeDrawer}>Cancel</button>
                  <button className="product-add-button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : selected ? 'Save changes' : 'Add employee'}
                  </button>
                </footer>
              </Form>
            )}
          </Formik>
        </section>
      </div>
      )}
    </div>
  )
}

export default Employees