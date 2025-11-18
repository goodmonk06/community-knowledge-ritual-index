# Knowledge & Ritual Index

**コミュニティ内の代表的なナレッジと、それに紐づくワーク・儀礼・実践をインデックス化する「知と儀式の索引」サービス**

An index connecting knowledge items (articles, teachings, concepts) with their associated rituals and practices. This application helps communities track how knowledge is applied through specific rituals, and conversely, which knowledge supports each ritual.

## 🎯 Purpose

The Knowledge & Ritual Index serves as a living repository that:

- **Bridges Theory and Practice**: Explicitly connects abstract knowledge with concrete rituals and practices
- **Preserves Applied Wisdom**: Documents not just what a community knows, but how they practice it
- **Supports Learning**: Helps newcomers understand which rituals apply which teachings
- **Tracks Evolution**: Shows how knowledge and practices develop together over time

### Use Cases

1. **Community Knowledge Management**: Track your community's shared teachings and how they're practiced
2. **Personal Practice**: Index your own learnings and associated daily/weekly rituals
3. **Teaching & Onboarding**: Show new members the connection between concepts and practices
4. **Research**: Analyze relationships between different knowledge domains and ritual types

## 🏗️ Architecture

### Tech Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Infrastructure**: Docker Compose for local development
- **Styling**: CSS with a clean, minimal design

### Domain Model

#### KnowledgeItem
Represents a piece of knowledge, teaching, or concept.

```typescript
{
  id: string
  communityId: string
  title: string
  summaryMarkdown: string        // Markdown summary of the knowledge
  contentRefJson: {               // Reference to full content
    type: 'url' | 'file' | 'inline'
    value: string
    metadata?: Record<string, any>
  }
  tagsJson: string[]              // Categorization tags
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### KnowledgeRitualLink
Connects a knowledge item with a ritual/practice.

```typescript
{
  id: string
  knowledgeItemId: string
  ritualRefJson: {                // Reference to the ritual
    name: string
    description?: string
    frequency?: string            // e.g., "Daily", "Weekly"
    duration?: string             // e.g., "20 minutes"
    metadata?: Record<string, any>
  }
  relationshipType: 'supports' | 'originates_from' | 'applies_to'
  notesMarkdown: string           // Explain the relationship
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Relationship Types

- **`applies_to`**: The ritual directly applies this knowledge (e.g., mindfulness meditation applies mindfulness teachings)
- **`supports`**: The ritual supports or reinforces this knowledge (e.g., walking meditation supports embodiment teachings)
- **`originates_from`**: The ritual comes from or is derived from this knowledge (e.g., a breathing practice originates from breathwork research)

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- Docker and Docker Compose
- npm or yarn

### Quick Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd community-knowledge-ritual-index
   ```

2. **Run the setup script**
   ```bash
   chmod +x scripts/setup.sh
   ./scripts/setup.sh
   ```

   This script will:
   - Create `.env` file from `.env.example`
   - Start PostgreSQL via Docker Compose
   - Install npm dependencies
   - Generate Prisma client
   - Push database schema
   - Seed with sample data

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Application: http://localhost:3000
   - Prisma Studio (DB GUI): `npm run db:studio`

### Manual Setup

If you prefer manual setup:

```bash
# 1. Copy environment file
cp .env.example .env

# 2. Start PostgreSQL
docker-compose up -d

# 3. Install dependencies
npm install

# 4. Setup database
npm run db:generate
npm run db:push
npm run db:seed

# 5. Start development server
npm run dev
```

## 📖 Usage Guide

### Creating Knowledge Items

1. Navigate to "Create Knowledge Item" from the home page
2. Fill in:
   - **Title**: Name of the knowledge/teaching
   - **Summary**: Markdown-formatted description
   - **Content Reference**: Link to full content (URL, file path, or inline description)
   - **Tags**: Comma-separated categorization tags
   - **Community ID**: Identifier for your community (defaults to "sample-community")

### Linking Rituals to Knowledge

1. View a knowledge item
2. Click "Add Ritual Link"
3. Fill in ritual details:
   - **Ritual Name**: Name of the practice
   - **Description**: What the ritual involves
   - **Frequency**: How often it's practiced
   - **Duration**: How long it takes
   - **Relationship Type**: Choose how the ritual relates to the knowledge
   - **Notes**: Explain the connection in detail

### Viewing Relationships

- **From Knowledge → Rituals**: View a knowledge item to see all associated rituals
- **Browse All**: The knowledge list shows how many rituals are linked to each item

### Example Workflow

```
1. Create Knowledge: "Mindfulness and Present Moment Awareness"
   - Add summary about mindfulness principles
   - Tag: mindfulness, meditation, awareness

2. Link Ritual: "Daily Morning Meditation"
   - Frequency: Daily
   - Duration: 20 minutes
   - Relationship: applies_to
   - Notes: "This practice directly applies mindfulness principles..."

3. Link Another Ritual: "Mindful Walking"
   - Frequency: Weekly
   - Duration: 30-60 minutes
   - Relationship: applies_to
   - Notes: "Extends mindfulness into movement..."
```

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Create migration
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio

# Testing
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
```

### Utility Scripts

```bash
# Full setup (includes Docker, install, migrations, seed)
./scripts/setup.sh

# Reset database (WARNING: deletes all data)
./scripts/reset-db.sh
```

### Database Management

**View database with Prisma Studio:**
```bash
npm run db:studio
```

**Reset and reseed database:**
```bash
./scripts/reset-db.sh
```

**Create a migration:**
```bash
npm run db:migrate -- --name your_migration_name
```

## 📊 API Endpoints

### Knowledge Items

- `GET /api/knowledge` - List all knowledge items
  - Query params: `?communityId=xxx`, `?tag=xxx`
- `POST /api/knowledge` - Create knowledge item
- `GET /api/knowledge/[id]` - Get specific item
- `PUT /api/knowledge/[id]` - Update item
- `DELETE /api/knowledge/[id]` - Delete item

### Ritual Links

- `GET /api/ritual-links` - List all ritual links
  - Query params: `?knowledgeItemId=xxx`, `?relationshipType=xxx`
- `POST /api/ritual-links` - Create ritual link
- `GET /api/ritual-links/[id]` - Get specific link
- `PUT /api/ritual-links/[id]` - Update link
- `DELETE /api/ritual-links/[id]` - Delete link

## 🎨 Design Philosophy

### Simple, Explicit Cross-Linking

The index keeps the relationship model intentionally simple:
- Knowledge items are self-contained
- Rituals are referenced (not stored as separate entities)
- Relationships are explicit through `relationshipType`
- Markdown allows rich documentation

### JSON References

Both `contentRefJson` and `ritualRefJson` use JSON to allow flexibility:
- Store what's relevant to your use case
- Add metadata as needed
- Keep the schema stable while content evolves

### Community-Scoped

The `communityId` field allows:
- Multi-tenancy in the future
- Filtering by community
- Potential for community-specific views

## 🧪 Sample Data

The seed script includes examples of:
- **4 Knowledge Items**: Mindfulness, Breathwork, Gratitude, Embodiment
- **9 Ritual Links**: Various daily/weekly practices
- Different relationship types demonstrating the model

Run `npm run db:seed` to populate your database with these examples.

## 🔐 Environment Variables

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/knowledge_ritual_db?schema=public"
```

See `.env.example` for the template.

## 📝 License

See [LICENSE](LICENSE) file.

## 🤝 Contributing

This is a community knowledge ritual index. Contributions welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🙏 Acknowledgments

Built with:
- Next.js
- Prisma
- PostgreSQL
- TypeScript

---

**Note**: This application is designed as an index of applied knowledge. It works best when you actively document the connections between what your community knows and what your community practices.