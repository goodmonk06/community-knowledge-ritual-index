'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

export default function EditKnowledgePage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [formData, setFormData] = useState({
    communityId: '',
    title: '',
    summaryMarkdown: '',
    contentType: 'inline' as 'inline' | 'url' | 'file',
    contentValue: '',
    tags: '',
  })

  useEffect(() => {
    fetchItem()
  }, [id])

  const fetchItem = async () => {
    try {
      const response = await fetch(`/api/knowledge/${id}`)
      if (!response.ok) throw new Error('Failed to fetch item')
      const data = await response.json()

      setFormData({
        communityId: data.communityId,
        title: data.title,
        summaryMarkdown: data.summaryMarkdown,
        contentType: data.contentRefJson.type,
        contentValue: data.contentRefJson.value,
        tags: data.tagsJson.join(', '),
      })
    } catch (err: any) {
      alert(`Error: ${err.message}`)
    } finally {
      setFetching(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        communityId: formData.communityId,
        title: formData.title,
        summaryMarkdown: formData.summaryMarkdown,
        contentRefJson: {
          type: formData.contentType,
          value: formData.contentValue,
        },
        tagsJson: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      }

      const response = await fetch(`/api/knowledge/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to update knowledge item')
      }

      router.push(`/knowledge/${id}`)
    } catch (err: any) {
      alert(`Error: ${err.message}`)
      setLoading(false)
    }
  }

  if (fetching) return <div className="container loading">Loading...</div>

  return (
    <div className="container">
      <header className="header">
        <h1>Edit Knowledge Item</h1>
        <Link href={`/knowledge/${id}`} className="button button-secondary">
          Cancel
        </Link>
      </header>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="summaryMarkdown">Summary (Markdown) *</label>
            <textarea
              id="summaryMarkdown"
              required
              value={formData.summaryMarkdown}
              onChange={(e) =>
                setFormData({ ...formData, summaryMarkdown: e.target.value })
              }
              rows={8}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contentType">Content Reference Type *</label>
            <select
              id="contentType"
              value={formData.contentType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contentType: e.target.value as 'inline' | 'url' | 'file',
                })
              }
            >
              <option value="inline">Inline</option>
              <option value="url">URL</option>
              <option value="file">File</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="contentValue">Content Reference Value *</label>
            <input
              type="text"
              id="contentValue"
              required
              value={formData.contentValue}
              onChange={(e) =>
                setFormData({ ...formData, contentValue: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (comma-separated) *</label>
            <input
              type="text"
              id="tags"
              required
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="communityId">Community ID</label>
            <input
              type="text"
              id="communityId"
              value={formData.communityId}
              onChange={(e) =>
                setFormData({ ...formData, communityId: e.target.value })
              }
            />
          </div>

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  )
}
