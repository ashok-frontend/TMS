import { useCallback, useEffect, useState } from 'react'
import Icon from '../components/Icon'

interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  status: 'Active' | 'Draft'
}

interface ProductDraft {
  name: string
  sku: string
  category: string
  price: string
  stock: string
  status: Product['status']
}

const initialProducts: Product[] = [
  { id: 'PRD-1001', name: 'Classic Leather Wallet', sku: 'ACC-001', category: 'Accessories', price: 48, stock: 84, status: 'Active' },
  { id: 'PRD-1002', name: 'Everyday Canvas Tote', sku: 'BAG-014', category: 'Bags', price: 32, stock: 126, status: 'Active' },
  { id: 'PRD-1003', name: 'Ceramic Pour-over Set', sku: 'HOM-028', category: 'Home', price: 64, stock: 38, status: 'Active' },
  { id: 'PRD-1004', name: 'Ribbed Cotton Beanie', sku: 'APP-009', category: 'Apparel', price: 24, stock: 0, status: 'Draft' },
  { id: 'PRD-1005', name: 'Minimal Desk Lamp', sku: 'HOM-043', category: 'Home', price: 89, stock: 17, status: 'Active' },
  { id: 'PRD-1006', name: 'Travel Organizer', sku: 'ACC-022', category: 'Accessories', price: 36, stock: 52, status: 'Active' },
]

function toDraft(product: Product): ProductDraft {
  return {
    name: product.name,
    sku: product.sku,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock),
    status: product.status,
  }
}

function ProductsPage() {
  const [products, setProducts] = useState(initialProducts)
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<ProductDraft | null>(null)
  const [isNewProduct, setIsNewProduct] = useState(false)
  const [error, setError] = useState('')
  const [nextProductNumber, setNextProductNumber] = useState(1007)

  const startEditing = (product: Product) => {
    setEditingId(product.id)
    setDraft(toDraft(product))
    setIsNewProduct(false)
    setError('')
  }

  const addProduct = () => {
    const id = `PRD-${nextProductNumber}`
    setNextProductNumber((number) => number + 1)
    const product: Product = {
      id,
      name: '',
      sku: '',
      category: '',
      price: 0,
      stock: 0,
      status: 'Draft',
    }
    setProducts((current) => [product, ...current])
    startEditing(product)
    setIsNewProduct(true)
    setQuery('')
  }

  const cancelEditing = useCallback(() => {
    if (isNewProduct && editingId) {
      setProducts((current) => current.filter((product) => product.id !== editingId))
    }
    setEditingId(null)
    setDraft(null)
    setIsNewProduct(false)
    setError('')
  }, [editingId, isNewProduct])

  useEffect(() => {
    if (!editingId) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        cancelEditing()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [cancelEditing, editingId])

  const saveProduct = () => {
    if (!editingId || !draft) return

    const price = Number(draft.price)
    const stock = Number(draft.stock)
    if (
      !draft.name.trim() ||
      !draft.sku.trim() ||
      !draft.category.trim() ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setError('Enter a name, SKU, category, valid price, and whole-number stock amount.')
      return
    }

    setProducts((current) =>
      current.map((product) =>
        product.id === editingId
          ? {
              ...product,
              name: draft.name.trim(),
              sku: draft.sku.trim(),
              category: draft.category.trim(),
              price,
              stock,
              status: draft.status,
            }
          : product,
      ),
    )
    setEditingId(null)
    setDraft(null)
    setIsNewProduct(false)
    setError('')
  }

  const deleteProduct = (product: Product) => {
    if (!window.confirm(`Delete "${product.name}"? This action cannot be undone.`)) {
      return
    }

    setProducts((current) => current.filter((item) => item.id !== product.id))
  }

  const filteredProducts = products.filter((product) =>
    [product.id, product.name, product.sku, product.category, product.status]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )

  const updateDraft = <K extends keyof ProductDraft>(
    key: K,
    value: ProductDraft[K],
  ) => {
    setDraft((current) => (current ? { ...current, [key]: value } : current))
    setError('')
  }

  return (
    <div className="dashboard-page products-page">
      <section className="page-heading" aria-labelledby="products-title">
        <div>
          <p className="page-breadcrumb">
            Commerce <span aria-hidden="true">/</span> Products
          </p>
          <h1 id="products-title">Products</h1>
        </div>
        <button
          className="product-add-button"
          type="button"
          onClick={addProduct}
          disabled={editingId !== null}
        >
          Add product
        </button>
      </section>

      <section className="dashboard-card product-card" aria-labelledby="product-table-title">
        <header className="dashboard-card__header product-card__header">
          <div>
            <h2 id="product-table-title">Product catalog</h2>
            <p>{products.length} products in your store</p>
          </div>
          <label className="product-search">
            <span className="visually-hidden">Search products</span>
            <input
              className="form-control"
              type="search"
              value={query}
              placeholder="Search products..."
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        </header>
        <div className="product-table-wrap">
          <table className="table product-table align-middle">
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">SKU</th>
                <th scope="col">Category</th>
                <th scope="col">Price</th>
                <th scope="col">Stock</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-name">
                      <strong>{product.name || 'New product'}</strong>
                      <span>{product.id}</span>
                    </div>
                  </td>
                  <td><span className="product-sku">{product.sku || '-'}</span></td>
                  <td>{product.category || '-'}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>
                    <span className={product.stock === 0 ? 'product-stock product-stock--empty' : 'product-stock'}>
                      {product.stock}
                    </span>
                  </td>
                  <td>
                    <span className={`product-status product-status--${product.status.toLowerCase()}`}>
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <div className="product-row-actions">
                      <button
                        className="product-icon-action"
                        type="button"
                        onClick={() => startEditing(product)}
                        disabled={editingId !== null}
                        aria-label={`Edit ${product.name || 'new product'}`}
                        title="Edit product"
                      >
                        <Icon name="edit" />
                      </button>
                      <button
                        className="product-icon-action product-icon-action--delete"
                        type="button"
                        onClick={() => deleteProduct(product)}
                        disabled={editingId !== null}
                        aria-label={`Delete ${product.name || 'new product'}`}
                        title="Delete product"
                      >
                        <Icon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td className="product-empty" colSpan={7}>
                    No products match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {editingId && draft && (
        <div
          className="product-drawer-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              cancelEditing()
            }
          }}
        >
          <section
            className="product-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-drawer-title"
          >
            <header className="product-drawer__header">
              <div>
                <h2 id="product-drawer-title">
                  {isNewProduct ? 'Add product' : 'Edit product'}
                </h2>
                <p>{isNewProduct ? 'Add a new item to your catalog.' : `Product ID: ${editingId}`}</p>
              </div>
              <button
                className="product-drawer__close"
                type="button"
                aria-label="Close product form"
                onClick={cancelEditing}
              >
                <Icon name="close" />
              </button>
            </header>

            <form
              className="product-drawer__form"
              onSubmit={(event) => {
                event.preventDefault()
                saveProduct()
              }}
            >
              <label className="product-field">
                <span>Product name</span>
                <input
                  className="form-control"
                  value={draft.name}
                  onChange={(event) => updateDraft('name', event.currentTarget.value)}
                  autoFocus
                />
              </label>
              <label className="product-field">
                <span>SKU</span>
                <input
                  className="form-control"
                  value={draft.sku}
                  onChange={(event) => updateDraft('sku', event.currentTarget.value)}
                />
              </label>
              <label className="product-field">
                <span>Category</span>
                <input
                  className="form-control"
                  value={draft.category}
                  onChange={(event) => updateDraft('category', event.currentTarget.value)}
                />
              </label>
              <div className="product-field-row">
                <label className="product-field">
                  <span>Price</span>
                  <input
                    className="form-control"
                    type="number"
                    min="0"
                    step="0.01"
                    value={draft.price}
                    onChange={(event) => updateDraft('price', event.currentTarget.value)}
                  />
                </label>
                <label className="product-field">
                  <span>Stock</span>
                  <input
                    className="form-control"
                    type="number"
                    min="0"
                    step="1"
                    value={draft.stock}
                    onChange={(event) => updateDraft('stock', event.currentTarget.value)}
                  />
                </label>
              </div>
              <label className="product-field">
                <span>Status</span>
                <select
                  className="form-select"
                  value={draft.status}
                  onChange={(event) => updateDraft('status', event.currentTarget.value as Product['status'])}
                >
                  <option>Active</option>
                  <option>Draft</option>
                </select>
              </label>
              {error && <p className="product-form-error" role="alert">{error}</p>}
              <footer className="product-drawer__footer">
                <button className="product-drawer__cancel" type="button" onClick={cancelEditing}>
                  Cancel
                </button>
                <button className="product-add-button" type="submit">
                  {isNewProduct ? 'Add product' : 'Save changes'}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default ProductsPage
