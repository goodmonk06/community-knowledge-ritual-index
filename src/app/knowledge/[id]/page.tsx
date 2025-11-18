'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface RitualLink {
  id: string
  ritualRefJson: {
    name: string
    description?: string
    frequency?: string
    duration?: string
  }
  relationshipType: string
  notesMarkdown: string
  createdAt: string
}

interface KnowledgeItem {
  id: string
  title: string
  summaryMarkdown: string
  contentRefJson: {
    type: string
    value: string
    metadata?: any
  }
  tagsJson: string[]
  createdAt: string
  ritualLinks: RitualLink[]
}

export default function KnowledgeDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [item, setItem] = useState<KnowledgeItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchItem()
  }, [id])

  const fetchItem = async () => {
    try {
      const response = await fetch(`/api/knowledge/${id}`)
      if (!response.ok) throw new Error('Failed to fetch item')
      const data = await response.json()
      setItem(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteLink = async (linkId: string) => {
    if (!confirm('Are you sure you want to delete this ritual link?')) return

    try {
      const response = await fetch(`/api/ritual-links/${linkId}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete link')
      fetchItem()
    } catch (err: any) {
      alert(`Error: ${err.message}`)
    }
  }

  if (loading) return <div className="container loading">Loading...</div>
  if (error) return <div className="container error">Error: {error}</div>
  if (!item) return <div className="container error">Item not found</div>

  return (
    <div className="container">
      <header className="header">
        <h1>{item.title}</h1>
        <Link href="/knowledge" className="button button-secondary">
          Back to List
        </Link>
        <Link href={`/knowledge/${id}/edit`} className="button">
          Edit
        </Link>
        <Link href={`/knowledge/${id}/add-ritual`} className="button">
          Add Ritual Link
        </Link>
      </header>

      <div className="card">
        <h2>Summary</h2>
        <div className="markdown">{item.summaryMarkdown}</div>

        <h3>Tags</h3>
        <div className="tags">
          {item.tagsJson.map((tag, i) => (
            <span key={i} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <h3>Content Reference</h3>
        <p>
          <strong>Type:</strong> {item.contentRefJson.type}
        </p>
        <p>
          <strong>Value:</strong> {item.contentRefJson.value}
        </p>
        {item.contentRefJson.metadata && (
          <details>
            <summary>Metadata</summary>
            <pre style={{ background: '#f5f5f5', padding: '1rem', overflow: 'auto' }}>
              {JSON.stringify(item.contentRefJson.metadata, null, 2)}
            </pre>
          </details>
        )}
      </div>

      <div className="card">
        <h2>Associated Rituals ({item.ritualLinks.length})</h2>

        {item.ritualLinks.length === 0 ? (
          <p>No ritual links yet. Add one to connect knowledge with practice!</p>
        ) : (
          item.ritualLinks.map((link) => (
            <div key={link.id} className="link-item">
              <h4>
                {link.ritualRefJson.name}
                <span className="badge">{link.relationshipType}</span>
              </h4>
              {link.ritualRefJson.description && (
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  {link.ritualRefJson.description}
                </p>
              )}
              <div style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                {link.ritualRefJson.frequency && (
                  <span style={{ marginRight: '1rem' }}>
                    <strong>Frequency:</strong> {link.ritualRefJson.frequency}
                  </span>
                )}
                {link.ritualRefJson.duration && (
                  <span>
                    <strong>Duration:</strong> {link.ritualRefJson.duration}
                  </span>
                )}
              </div>
              <div className="markdown" style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                <strong>Notes:</strong>
                <p>{link.notesMarkdown}</p>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <button
                  onClick={() => handleDeleteLink(link.id)}
                  className="button button-danger"
                  style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
                >
                  Delete Link
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
