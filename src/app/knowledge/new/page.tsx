'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewKnowledgePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    communityId: 'sample-community',
    title: '',
    summaryMarkdown: '',
    contentType: 'inline' as 'inline' | 'url' | 'file',
    contentValue: '',
    tags: '',
  })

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

      const response = await fetch('/api/knowledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to create knowledge item')
      }

      const data = await response.json()
      router.push(`/knowledge/${data.id}`)
    } catch (err: any) {
      alert(`Error: ${err.message}`)
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Create Knowledge Item</h1>
        <Link href="/knowledge" className="button button-secondary">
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
              placeholder="e.g., Mindfulness and Present Moment Awareness"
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
              placeholder="Write a summary in markdown format..."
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
              placeholder={
                formData.contentType === 'url'
                  ? 'https://example.com/article'
                  : formData.contentType === 'file'
                  ? '/path/to/document.pdf'
                  : 'Brief description or content'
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
              placeholder="e.g., mindfulness, meditation, awareness"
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
            {loading ? 'Creating...' : 'Create Knowledge Item'}
          </button>
        </form>
      </div>
    </div>
  )
}
