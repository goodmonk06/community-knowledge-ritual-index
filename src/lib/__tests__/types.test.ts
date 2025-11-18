import { describe, it, expect } from '@jest/globals'
import {
  RelationshipType,
  ContentRefSchema,
  RitualRefSchema,
  KnowledgeItemSchema,
  KnowledgeRitualLinkSchema,
} from '../types'

describe('Type Schemas', () => {
  describe('RelationshipType', () => {
    it('should validate correct relationship types', () => {
      expect(() => RelationshipType.parse('supports')).not.toThrow()
      expect(() => RelationshipType.parse('originates_from')).not.toThrow()
      expect(() => RelationshipType.parse('applies_to')).not.toThrow()
    })

    it('should reject invalid relationship types', () => {
      expect(() => RelationshipType.parse('invalid')).toThrow()
      expect(() => RelationshipType.parse('SUPPORTS')).toThrow()
    })
  })

  describe('ContentRefSchema', () => {
    it('should validate inline content ref', () => {
      const data = {
        type: 'inline',
        value: 'Some content description',
      }
      const result = ContentRefSchema.parse(data)
      expect(result.type).toBe('inline')
      expect(result.value).toBe('Some content description')
    })

    it('should validate URL content ref with metadata', () => {
      const data = {
        type: 'url',
        value: 'https://example.com/article',
        metadata: { author: 'John Doe', published: '2024-01-01' },
      }
      const result = ContentRefSchema.parse(data)
      expect(result.type).toBe('url')
      expect(result.metadata?.author).toBe('John Doe')
    })

    it('should reject invalid content ref type', () => {
      const data = {
        type: 'invalid',
        value: 'test',
      }
      expect(() => ContentRefSchema.parse(data)).toThrow()
    })

    it('should require value field', () => {
      const data = {
        type: 'inline',
      }
      expect(() => ContentRefSchema.parse(data)).toThrow()
    })
  })

  describe('RitualRefSchema', () => {
    it('should validate minimal ritual ref', () => {
      const data = {
        name: 'Morning Meditation',
      }
      const result = RitualRefSchema.parse(data)
      expect(result.name).toBe('Morning Meditation')
    })

    it('should validate full ritual ref', () => {
      const data = {
        name: 'Morning Meditation',
        description: '20 minutes of seated meditation',
        frequency: 'Daily',
        duration: '20 minutes',
        metadata: { difficulty: 'beginner' },
      }
      const result = RitualRefSchema.parse(data)
      expect(result.name).toBe('Morning Meditation')
      expect(result.frequency).toBe('Daily')
      expect(result.metadata?.difficulty).toBe('beginner')
    })

    it('should require name field', () => {
      const data = {
        description: 'Some description',
      }
      expect(() => RitualRefSchema.parse(data)).toThrow()
    })
  })

  describe('KnowledgeItemSchema', () => {
    it('should validate valid knowledge item', () => {
      const data = {
        communityId: 'test-community',
        title: 'Mindfulness Practice',
        summaryMarkdown: '# Mindfulness\n\nA practice of present moment awareness.',
        contentRefJson: {
          type: 'inline',
          value: 'Mindfulness teaching content',
        },
        tagsJson: ['mindfulness', 'meditation'],
      }
      const result = KnowledgeItemSchema.parse(data)
      expect(result.title).toBe('Mindfulness Practice')
      expect(result.tagsJson).toHaveLength(2)
    })

    it('should reject empty title', () => {
      const data = {
        communityId: 'test-community',
        title: '',
        summaryMarkdown: 'Summary',
        contentRefJson: { type: 'inline', value: 'content' },
        tagsJson: [],
      }
      expect(() => KnowledgeItemSchema.parse(data)).toThrow()
    })

    it('should reject empty summary', () => {
      const data = {
        communityId: 'test-community',
        title: 'Title',
        summaryMarkdown: '',
        contentRefJson: { type: 'inline', value: 'content' },
        tagsJson: [],
      }
      expect(() => KnowledgeItemSchema.parse(data)).toThrow()
    })

    it('should validate with optional id', () => {
      const data = {
        id: 'existing-id',
        communityId: 'test-community',
        title: 'Title',
        summaryMarkdown: 'Summary',
        contentRefJson: { type: 'inline', value: 'content' },
        tagsJson: [],
      }
      const result = KnowledgeItemSchema.parse(data)
      expect(result.id).toBe('existing-id')
    })
  })

  describe('KnowledgeRitualLinkSchema', () => {
    it('should validate valid ritual link', () => {
      const data = {
        knowledgeItemId: 'knowledge-123',
        ritualRefJson: {
          name: 'Daily Practice',
          frequency: 'Daily',
        },
        relationshipType: 'applies_to',
        notesMarkdown: 'This practice directly applies the teaching.',
      }
      const result = KnowledgeRitualLinkSchema.parse(data)
      expect(result.knowledgeItemId).toBe('knowledge-123')
      expect(result.relationshipType).toBe('applies_to')
    })

    it('should reject invalid relationship type', () => {
      const data = {
        knowledgeItemId: 'knowledge-123',
        ritualRefJson: { name: 'Practice' },
        relationshipType: 'invalid_type',
        notesMarkdown: 'Notes',
      }
      expect(() => KnowledgeRitualLinkSchema.parse(data)).toThrow()
    })

    it('should require all fields', () => {
      const incomplete = {
        knowledgeItemId: 'knowledge-123',
        ritualRefJson: { name: 'Practice' },
        // missing relationshipType and notesMarkdown
      }
      expect(() => KnowledgeRitualLinkSchema.parse(incomplete)).toThrow()
    })
  })
})
