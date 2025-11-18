import { z } from 'zod'

// ============================================================================
// ENUMS & CONSTANTS
// ============================================================================

export const RelationshipType = z.enum(['supports', 'originates_from', 'applies_to'])
export type RelationshipType = z.infer<typeof RelationshipType>

export const CommunityStatus = z.enum(['active', 'archived', 'pending'])
export type CommunityStatus = z.infer<typeof CommunityStatus>

export const UserStatus = z.enum(['active', 'inactive', 'suspended'])
export type UserStatus = z.infer<typeof UserStatus>

export const KnowledgeItemStatus = z.enum(['draft', 'published', 'archived'])
export type KnowledgeItemStatus = z.infer<typeof KnowledgeItemStatus>

export const RitualType = z.enum([
  'meditation',
  'exercise',
  'journaling',
  'breathwork',
  'study',
  'creative',
  'social',
  'other',
])
export type RitualType = z.infer<typeof RitualType>

// ============================================================================
// NESTED SCHEMAS
// ============================================================================

export const ContentRefSchema = z.object({
  type: z.enum(['url', 'file', 'inline']),
  value: z.string(),
  metadata: z.record(z.any()).optional(),
})
export type ContentRef = z.infer<typeof ContentRefSchema>

export const RitualRefSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  frequency: z.string().optional(),
  duration: z.string().optional(),
  metadata: z.record(z.any()).optional(),
})
export type RitualRef = z.infer<typeof RitualRefSchema>

// ============================================================================
// CORE ENTITY SCHEMAS
// ============================================================================

// Community
export const CommunitySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  settingsJson: z.record(z.any()).optional(),
  status: CommunityStatus.optional(),
})
export type CommunityInput = z.infer<typeof CommunitySchema>

// User
export const UserSchema = z.object({
  id: z.string().optional(),
  email: z.string().email('Invalid email address'),
  name: z.string().min(1, 'Name is required'),
  communityId: z.string().optional().nullable(),
  profileJson: z.record(z.any()).optional(),
  status: UserStatus.optional(),
})
export type UserInput = z.infer<typeof UserSchema>

// Knowledge Category
export const KnowledgeCategorySchema = z.object({
  id: z.string().optional(),
  communityId: z.string(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  parentId: z.string().optional().nullable(),
  slug: z.string().min(1, 'Slug is required'),
  color: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  sortOrder: z.number().int().optional(),
})
export type KnowledgeCategoryInput = z.infer<typeof KnowledgeCategorySchema>

// Knowledge Item
export const KnowledgeItemSchema = z.object({
  id: z.string().optional(),
  communityId: z.string(),
  categoryId: z.string().optional().nullable(),
  createdById: z.string().optional().nullable(),
  title: z.string().min(1, 'Title is required'),
  summaryMarkdown: z.string().min(1, 'Summary is required'),
  contentRefJson: ContentRefSchema,
  tagsJson: z.array(z.string()),
  metadata: z.record(z.any()).optional(),
  status: KnowledgeItemStatus.optional(),
})
export type KnowledgeItemInput = z.infer<typeof KnowledgeItemSchema>

// Knowledge Ritual Link
export const KnowledgeRitualLinkSchema = z.object({
  id: z.string().optional(),
  knowledgeItemId: z.string(),
  ritualRefJson: RitualRefSchema,
  relationshipType: RelationshipType,
  notesMarkdown: z.string(),
  metadata: z.record(z.any()).optional(),
})
export type KnowledgeRitualLinkInput = z.infer<typeof KnowledgeRitualLinkSchema>

// Ritual Template
export const RitualTemplateSchema = z.object({
  id: z.string().optional(),
  communityId: z.string(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  typeJson: z.record(z.any()),  // Flexible type configuration
  defaultFrequency: z.string().optional().nullable(),
  defaultDuration: z.string().optional().nullable(),
  tagsJson: z.array(z.string()).optional(),
  metadata: z.record(z.any()).optional(),
  isPublic: z.boolean().optional(),
})
export type RitualTemplateInput = z.infer<typeof RitualTemplateSchema>

// Practice Log
export const PracticeLogSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  communityId: z.string(),
  templateId: z.string().optional().nullable(),
  ritualName: z.string().min(1, 'Ritual name is required'),
  ritualType: RitualType.optional().nullable(),
  durationMinutes: z.number().int().positive().optional().nullable(),
  completedAt: z.string().datetime().optional(),  // ISO string
  notesMarkdown: z.string().optional().nullable(),
  moodBefore: z.number().int().min(1).max(10).optional().nullable(),
  moodAfter: z.number().int().min(1).max(10).optional().nullable(),
  metadata: z.record(z.any()).optional(),
})
export type PracticeLogInput = z.infer<typeof PracticeLogSchema>

// Insight
export const InsightSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  knowledgeItemId: z.string().optional().nullable(),
  practiceLogId: z.string().optional().nullable(),
  title: z.string().min(1, 'Title is required'),
  contentMarkdown: z.string().min(1, 'Content is required'),
  tagsJson: z.array(z.string()).optional(),
  isPrivate: z.boolean().optional(),
})
export type InsightInput = z.infer<typeof InsightSchema>
