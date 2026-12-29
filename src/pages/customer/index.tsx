import { useCallback, useEffect, useState } from 'react'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import Icon from '../../components/Icon'
import { getErrorMessage } from '../../api/errors'
import { customersApi } from '../../api/customer'
import type { Customer, CustomerDraft, CustomerInput } from '../../types/customer'
import Counter from '../orders'
import Product from '../orders/product'

const mobile = /^[6-9]\d{9}$/
const gstin = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/

const customerSchema = Yup.object({
  name: Yup.string().trim().min(3, 'Enter at least 3 characters').required('Name is required'),
  phone: Yup.string().trim().matches(mobile, 'Enter a 10-digit mobile number').required('Mobile number is required'),
  alternatePhone: Yup.string().trim().matches(mobile, { message: 'Enter a 10-digit mobile number', excludeEmptyString: true }),
  email: Yup.string().trim().email('Enter a valid email'),
  type: Yup.string().oneOf(['Retail', 'Wholesale']).required(),
  gstin: Yup.string().trim().uppercase().matches(gstin, { message: 'Enter a valid 15-character GSTIN', excludeEmptyString: true }),
  address: Yup.string().trim(),
  city: Yup.string().trim(),
  outstanding: Yup.string().test('due', 'Due amount must be 0 or more', (v) => Number(v ?? 0) >= 0),
  status: Yup.string().oneOf(['Active', 'Inactive']).required(),
})

const textFields = [
  { name: 'name', label: 'Customer name', type: 'text' },
  { name: 'phone', label: 'Mobile number', type: 'tel' },
  { name: 'alternatePhone', label: 'Alternate number (optional)', type: 'tel' },
  { name: 'email', label: 'Email (optional)', type: 'email' },
  { name: 'gstin', label: 'GSTIN (optional)', type: 'text' },
  { name: 'address', label: 'Address', type: 'text' },
  { name: 'city', label: 'City', type: 'text' },
  { name: 'outstanding', label: 'Outstanding due (₹)', type: 'number' },
]

const rupees = (amount?: number | null) => {
  if (amount === undefined || amount === null) return '-';
  return amount.toLocaleString('en-IN');
};


function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'All' | 'Retail' | 'Wholesale' | 'Due'>('All')
  const [editing, setEditing] = useState<Customer | 'new' | null>(null) // null = closed

  const selected = editing === 'new' ? null : editing
  const initialValues: CustomerDraft = {
    name: selected?.name ?? '',
    phone: selected?.phone ?? '',
    alternatePhone: selected?.alternatePhone ?? '',
    email: selected?.email ?? '',
    type: selected?.type ?? 'Retail',
    gstin: selected?.gstin ?? '',
    address: selected?.address ?? '',
    city: selected?.city ?? '',
    outstanding: String(selected?.outstanding ?? 0),
    status: selected?.status ?? 'Active',
  }

  const loadCustomers = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true)
    setLoadError('')
    try {
      setCustomers(await customersApi.list(signal))
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setLoadError(getErrorMessage(err))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadCustomers(controller.signal)
    return () => controller.abort()
  }, [loadCustomers])

  const closeDrawer = useCallback(() => setEditing(null), [])

  useEffect(() => {
    if (!editing) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [editing, closeDrawer])

  const saveCustomer = async (input: CustomerInput) => {
    if (selected) {
      const saved = await customersApi.update(selected.id, input)
      setCustomers((current) => current.map((c) => (c.id === saved.id ? saved : c)))
    } else {
      const saved = await customersApi.create(input)
      setCustomers((current) => [saved, ...current])
      setQuery('')
      setFilter('All')
    }
    closeDrawer()
  }

  const deleteCustomer = async (customer: Customer) => {
    setActionError('')
    if (customer.outstanding > 0) {
      setActionError(`${customer.name} still owes ${rupees(customer.outstanding)}. Clear the due before deleting.`)
      return
    }
    if (!window.confirm(`Delete "${customer.name}"? This action cannot be undone.`)) return
    try {
      await customersApi.remove(customer.id)
      setCustomers((current) => current.filter((c) => c.id !== customer.id))
    } catch {
      setActionError('Could not delete the customer. Please try again.')
    }
  }

  const search = query.trim().toLowerCase()
  const filtered = customers.filter(
    (c) =>
      (filter === 'All' || (filter === 'Due' ? c.outstanding > 0 : c.type === filter)) &&
      [c.name, c.phone, c.alternatePhone, c.email, c.city, c.gstin].join(' ').toLowerCase().includes(search),
  )
  const totalDue = customers.reduce((sum, c) => sum + c.outstanding, 0)

  return (
    <div className="dashboard-page products-page">
      <section className="page-heading" aria-labelledby="customers-title">
        <div>
          <p className="page-breadcrumb">
            Sales <span aria-hidden="true">/</span> Customers
          </p>
          <h1 id="customers-title">Customers</h1>
        </div>
        <button className="product-add-button" type="button" onClick={() => setEditing('new')} disabled={isLoading}>
          Add customer
        </button>
      </section>

      <section className="dashboard-card product-card" aria-labelledby="customer-table-title">
        <header className="dashboard-card__header product-card__header">
          <div>
            <h2 id="customer-table-title">Customer directory</h2>
            <p>{customers.length} customers, {rupees(totalDue)} outstanding</p>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <select
              className="form-select w-auto"
              aria-label="Filter customers"
              value={filter}
              onChange={(e) => setFilter(e.currentTarget.value as typeof filter)}
            >
              <option value="All">All customers</option>
              <option value="Retail">Retail</option>
              <option value="Wholesale">Wholesale</option>
              <option value="Due">With dues</option>
            </select>
            <label className="product-search">
              <span className="visually-hidden">Search customers</span>
              <input
                className="form-control"
                type="search"
                value={query}
                placeholder="Search name, mobile, city..."
                onChange={(e) => setQuery(e.currentTarget.value)}
              />
            </label>
          </div>
        </header>

        {actionError && <p className="product-form-error px-3" role="alert">{actionError}</p>}

        <div className="product-table-wrap">
          <table className="table product-table align-middle">
            <thead>
              <tr>
                <th scope="col">Customer</th>
                <th scope="col">Mobile</th>
                <th scope="col">Type</th>
                <th scope="col">City</th>
                <th scope="col">Outstanding</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr><td className="product-empty" colSpan={7}>Loading customers...</td></tr>
              )}
              {loadError && (
                <tr>
                  <td className="product-empty" colSpan={7} role="alert">
                    {loadError}{' '}
                    <button type="button" onClick={() => loadCustomers()}>Retry</button>
                  </td>
                </tr>
              )}
              {!isLoading && filtered.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="product-name">
                      <strong>{customer.name}</strong>
                      <span>{customer.email || customer.gstin}</span>
                    </div>
                  </td>
                  <td><a href={`tel:${customer.phone}`}>{customer.phone}</a></td>
                  <td>{customer.type}</td>
                  <td>{customer.city}</td>
                  <td className={customer.outstanding > 0 ? 'text-danger fw-semibold' : ''}>
                    {rupees(customer.outstanding)}
                  </td>
                  <td>
                    <span className={`product-status product-status--${customer.status === 'Active' ? 'active' : 'draft'}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td>
                    <div className="product-row-actions">
                      <button className="product-icon-action" type="button" onClick={() => setEditing(customer)} aria-label={`Edit ${customer.name}`}>
                        <Icon name="edit" />
                      </button>
                      <button className="product-icon-action product-icon-action--delete" type="button" onClick={() => deleteCustomer(customer)} aria-label={`Delete ${customer.name}`}>
                        <Icon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!isLoading && !loadError && filtered.length === 0 && (
                <tr>
                  <td className="product-empty" colSpan={7}>
                    {customers.length ? 'No customers match your search or filter.' : 'No customers yet.'}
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
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer()
          }}
        >
          <section className="product-drawer" role="dialog" aria-modal="true" aria-labelledby="customer-drawer-title">
            <header className="product-drawer__header">
              <h2 id="customer-drawer-title">{selected ? 'Edit customer' : 'Add customer'}</h2>
              <button className="product-drawer__close" type="button" aria-label="Close customer form" onClick={closeDrawer}>
                <Icon name="close" />
              </button>
            </header>

            <Formik
              initialValues={initialValues}
              validationSchema={customerSchema}
              onSubmit={async (values, { setStatus, setFieldError }) => {
                setStatus(undefined)
                const phone = values.phone.trim()
                if (customers.some((c) => c.phone === phone && c.id !== selected?.id)) {
                  setFieldError('phone', 'A customer with this mobile number already exists')
                  return
                }
                try {
                  await saveCustomer({
                    name: values.name.trim(),
                    phone,
                    alternatePhone: values.alternatePhone.trim(),
                    email: values.email.trim(),
                    type: values.type,
                    gstin: values.gstin.trim().toUpperCase(),
                    address: values.address.trim(),
                    city: values.city.trim(),
                    outstanding: Number(values.outstanding),
                    status: values.status,
                  })
                } catch {
                  setStatus('Could not save the customer. Please try again.')
                }
              }}
            >
              {({ isSubmitting, status }) => (
                <Form className="product-drawer__form" noValidate>
                  <label className="product-field">
                    <span>Customer type</span>
                    <Field as="select" className="form-select" name="type">
                      <option>Retail</option>
                      <option>Wholesale</option>
                    </Field>
                  </label>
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
                      {isSubmitting ? 'Saving...' : selected ? 'Save changes' : 'Add customer'}
                    </button>
                  </footer>
                </Form>
              )}
            </Formik>
          </section>
        </div>
      )}

      <br />
      <Counter />
      <br />
      <Product name="Laptop" price={45000} />
      <Product name="Tablet" price={25000} />
      <Product name="Mobile" price={15000} />

    </div>
  )
}

export default Customers