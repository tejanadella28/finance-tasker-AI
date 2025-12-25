import React, { useEffect, useState } from 'react'
import client from '../api/client'
import PageSection from './ui/PageSection'
import PrimaryButton from './ui/PrimaryButton'

export default function AddTransactionForm({ onCreated }) {
  const [form, setForm] = useState({
    amount: '',
    category: '',
    transaction_type: 'EXPENSE',
    date: new Date().toISOString().slice(0, 10),
    is_recurring: false,
    note: '',
  })
  const [categories, setCategories] = useState([])
  const [newCategory, setNewCategory] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await client.get('/categories/')
        setCategories(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    loadCategories()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setIsError(false)

    if (Number(form.amount) <= 0) {
      setMessage('Amount must be greater than 0')
      setIsError(true)
      return
    }

    try {
      if (!form.category && !newCategory) {
        setMessage('Please select a category or add a new one')
        setIsError(true)
        return
      }

      // Normalize date to YYYY-MM-DD if user typed DD-MM-YYYY
      let submitDate = form.date
      if (/^\d{2}-\d{2}-\d{4}$/.test(form.date)) {
        const [dd, mm, yyyy] = form.date.split('-')
        submitDate = `${yyyy}-${mm}-${dd}`
      }

      let categoryId = form.category
      if (!categoryId && newCategory) {
        const catRes = await client.post('/categories/', { name: newCategory })
        categoryId = catRes.data.id
        setCategories((prev) => [...prev, catRes.data])
      }

      await client.post('/transactions/', { ...form, date: submitDate, category: categoryId })
      setMessage('Saved!')
      setIsError(false)
      setForm((prev) => ({ ...prev, amount: '', note: '' }))
      onCreated?.()
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to save')
      setIsError(true)
    }
  }

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  return (
    <PageSection title="Add Transaction" subtitle="Log income or expenses with inline validation">
      <div className="card glass-card" style={{ maxWidth: 960, margin: '0 auto' }}>
        {message && (
          <div className={`badge ${isError ? 'error' : 'success'}`} style={{ marginBottom: 12 }}>
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field">
            <label>Amount</label>
            <input name="amount" type="number" step="0.01" value={form.amount} onChange={onChange} required />
            <span className="muted" style={{ fontSize: 12 }}>Greater than 0</span>
          </div>

          <div className="field">
            <label>Type</label>
            <select name="transaction_type" value={form.transaction_type} onChange={onChange}>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </select>
          </div>

          <div className="field">
            <label>Date</label>
            <input name="date" type="date" value={form.date} onChange={onChange} />
            <span className="muted" style={{ fontSize: 12 }}>dd-mm-yyyy also accepted</span>
          </div>

          <div className="field">
            <label>Category</label>
            <select name="category" value={form.category} onChange={onChange}>
              <option value="">Select existing</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Or add new category</label>
            <input placeholder="New category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
            <span className="muted" style={{ fontSize: 12 }}>We will create it on save</span>
          </div>

          <div className="field" style={{ alignSelf: 'flex-end' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input name="is_recurring" type="checkbox" checked={form.is_recurring} onChange={onChange} /> Recurring
            </label>
          </div>

          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label>Note</label>
            <input name="note" value={form.note} onChange={onChange} placeholder="Optional context" />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <PrimaryButton type="submit">Save Transaction</PrimaryButton>
          </div>
        </form>
      </div>
    </PageSection>
  )
}
