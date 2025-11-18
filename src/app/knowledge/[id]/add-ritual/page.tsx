'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

export default function AddRitualLinkPage() {
  const router = useRouter()
  const params = useParams()
  const knowledgeItemId = params.id as string
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    ritualName: '',
    ritualDescription: '',
    frequency: '',
    duration: '',
    relationshipType: 'applies_to' as 'supports' | 'originates_from' | 'applies_to',
    notesMarkdown: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        knowledgeItemId,
        ritualRefJson: {
          name: formData.ritualName,
          description: formData.ritualDescription || undefined,
          frequency: formData.frequency || undefined,
          duration: formData.duration || undefined,
        },
        relationshipType: formData.relationshipType,
        notesMarkdown: formData.notesMarkdown,
      }

      const response = await fetch('/api/ritual-links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to create ritual link')
      }

      router.push(`/knowledge/${knowledgeItemId}`)
    } catch (err: any) {
      alert(`Error: ${err.message}`)
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Add Ritual Link</h1>
        <Link href={`/knowledge/${knowledgeItemId}`} className="button button-secondary">
          Cancel
        </Link>
      </header>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="ritualName">Ritual Name *</label>
            <input
              type="text"
              id="ritualName"
              required
              value={formData.ritualName}
              onChange={(e) => setFormData({ ...formData, ritualName: e.target.value })}
              placeholder="e.g., Daily Morning Meditation"
            />
          </div>

          <div className="form-group">
            <label htmlFor="ritualDescription">Ritual Description</label>
            <textarea
              id="ritualDescription"
              value={formData.ritualDescription}
              onChange={(e) =>
                setFormData({ ...formData, ritualDescription: e.target.value })
              }
              placeholder="Brief description of the ritual..."
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="frequency">Frequency</label>
            <input
              type="text"
              id="frequency"
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              placeholder="e.g., Daily, Weekly, Monthly"
            />
          </div>

          <div className="form-group">
            <label htmlFor="duration">Duration</label>
            <input
              type="text"
              id="duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g., 20 minutes, 1 hour"
            />
          </div>

          <div className="form-group">
            <label htmlFor="relationshipType">Relationship Type *</label>
            <select
              id="relationshipType"
              value={formData.relationshipType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  relationshipType: e.target.value as
                    | 'supports'
                    | 'originates_from'
                    | 'applies_to',
                })
              }
            >
              <option value="applies_to">Applies To</option>
              <option value="supports">Supports</option>
              <option value="originates_from">Originates From</option>
            </select>
            <small style={{ display: 'block', marginTop: '0.3rem', color: '#666' }}>
              • <strong>Applies To:</strong> The ritual directly applies this knowledge
              <br />
              • <strong>Supports:</strong> The ritual supports or reinforces this knowledge
              <br />• <strong>Originates From:</strong> The ritual comes from this knowledge
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="notesMarkdown">Notes (Markdown) *</label>
            <textarea
              id="notesMarkdown"
              required
              value={formData.notesMarkdown}
              onChange={(e) =>
                setFormData({ ...formData, notesMarkdown: e.target.value })
              }
              placeholder="Explain how this ritual relates to the knowledge item..."
              rows={6}
            />
          </div>

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Creating...' : 'Add Ritual Link'}
          </button>
        </form>
      </div>
    </div>
  )
}
