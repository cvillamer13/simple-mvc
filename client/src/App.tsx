import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Product = {
  id: number
  name: string
  price: number
}

type ProductForm = {
  name: string
  price: string
}

const API_URL = 'http://localhost:5000/api/products'

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState<ProductForm>({ name: '', price: '' })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isEditing = useMemo(() => editingId !== null, [editingId])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Failed to load products')
      }

      const data = (await response.json()) as Product[]
      setProducts(data)
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchProducts()
  }, [])

  const resetForm = () => {
    setForm({ name: '', price: '' })
    setEditingId(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    const name = form.name.trim()
    const price = Number(form.price)

    if (!name || !Number.isFinite(price) || price < 0) {
      setError('Please enter a valid name and a non-negative price.')
      return
    }

    const method = isEditing ? 'PUT' : 'POST'
    const endpoint = isEditing ? `${API_URL}/${editingId}` : API_URL

    try {
      setLoading(true)
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, price })
      })

      if (!response.ok) {
        throw new Error(isEditing ? 'Failed to update product' : 'Failed to create product')
      }

      await fetchProducts()
      resetForm()
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (product: Product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      price: String(product.price)
    })
  }

  const handleDelete = async (id: number) => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Failed to delete product')
      }

      await fetchProducts()
      if (editingId === id) {
        resetForm()
      }
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="layout">
      <header className="titleBlock">
        <p className="eyebrow">React + TypeScript + PostgreSQL</p>
        <h1>Simple MVC Products CRUD</h1>
      </header>

      <section className="card">
        <h2>{isEditing ? 'Edit Product' : 'Add Product'}</h2>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Product name"
              required
            />
          </label>

          <label>
            Price
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
              placeholder="0.00"
              required
            />
          </label>

          <div className="actions">
            <button type="submit" disabled={loading}>
              {isEditing ? 'Update' : 'Create'}
            </button>
            {isEditing && (
              <button type="button" className="ghost" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="card">
        <h2>Products</h2>
        {loading && <p>Loading...</p>}
        {!loading && products.length === 0 && <p>No products yet.</p>}

        <ul className="list">
          {products.map((product) => (
            <li key={product.id}>
              <div>
                <strong>{product.name}</strong>
                <span>${Number(product.price).toFixed(2)}</span>
              </div>
              <div className="itemActions">
                <button type="button" onClick={() => handleEdit(product)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => void handleDelete(product.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
