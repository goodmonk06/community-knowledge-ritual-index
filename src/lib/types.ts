import { z } from 'zod'

// Relationship types
export const RelationshipType = z.enum(['supports', 'originates_from', 'applies_to'])
export type RelationshipType = z.infer<typeof RelationshipType>

// Content Reference Schema
export const ContentRefSchema = z.object({
  type: z.enum(['url', 'file', 'inline']),
  value: z.string(),
  metadata: z.record(z.any()).optional(),
})
export type ContentRef = z.infer<typeof ContentRefSchema>

// Ritual Reference Schema
export const RitualRefSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  frequency: z.string().optional(),
  duration: z.string().optional(),
  metadata: z.record(z.any()).optional(),
})
export type RitualRef = z.infer<typeof RitualRefSchema>

// Knowledge Item Schema
export const KnowledgeItemSchema = z.object({
  id: z.string().optional(),
  communityId: z.string(),
  title: z.string().min(1, 'Title is required'),
  summaryMarkdown: z.string().min(1, 'Summary is required'),
  contentRefJson: ContentRefSchema,
  tagsJson: z.array(z.string()),
})
export type KnowledgeItemInput = z.infer<typeof KnowledgeItemSchema>

// Knowledge Ritual Link Schema
export const KnowledgeRitualLinkSchema = z.object({
  id: z.string().optional(),
  knowledgeItemId: z.string(),
  ritualRefJson: RitualRefSchema,
  relationshipType: RelationshipType,
  notesMarkdown: z.string(),
})
export type KnowledgeRitualLinkInput = z.infer<typeof KnowledgeRitualLinkSchema>
