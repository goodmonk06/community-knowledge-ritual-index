'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface KnowledgeItem {
  id: string
  title: string
  summaryMarkdown: string
  tagsJson: string[]
  createdAt: string
  ritualLinks: any[]
}

export default function KnowledgePage() {
  const [items, setItems] = useState<KnowledgeItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await fetch('/api/knowledge')
      if (!response.ok) throw new Error('Failed to fetch items')
      const data = await response.json()
      setItems(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this knowledge item?')) return

    try {
      const response = await fetch(`/api/knowledge/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete item')
      fetchItems()
    } catch (err: any) {
      alert(`Error: ${err.message}`)
    }
  }

  if (loading) return <div className="container loading">Loading...</div>
  if (error) return <div className="container error">Error: {error}</div>

  return (
    <div className="container">
      <header className="header">
        <h1>Knowledge Items</h1>
        <Link href="/" className="button button-secondary">
          Home
        </Link>
        <Link href="/knowledge/new" className="button">
          Create New
        </Link>
      </header>

      {items.length === 0 ? (
        <div className="card">
          <p>No knowledge items yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <div key={item.id} className="card">
              <h2>{item.title}</h2>
              <div className="tags">
                {item.tagsJson.map((tag, i) => (
                  <span key={i} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
                {item.summaryMarkdown.substring(0, 150)}
                {item.summaryMarkdown.length > 150 ? '...' : ''}
              </p>
              <div style={{ marginTop: '1rem' }}>
                <span className="badge">{item.ritualLinks.length} rituals</span>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <Link href={`/knowledge/${item.id}`} className="button">
                  View Details
                </Link>
                <Link href={`/knowledge/${item.id}/edit`} className="button button-secondary">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="button button-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
