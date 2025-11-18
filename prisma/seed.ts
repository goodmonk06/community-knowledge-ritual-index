import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Clear existing data
  await prisma.knowledgeRitualLink.deleteMany()
  await prisma.knowledgeItem.deleteMany()

  // Create sample knowledge items
  const mindfulness = await prisma.knowledgeItem.create({
    data: {
      communityId: 'sample-community',
      title: 'Mindfulness and Present Moment Awareness',
      summaryMarkdown: `# Mindfulness Practice

Mindfulness is the practice of maintaining a nonjudgmental state of heightened or complete awareness of one's thoughts, emotions, or experiences on a moment-to-moment basis.

## Core Principles
- Present moment awareness
- Non-judgmental observation
- Acceptance of thoughts and feelings
- Cultivating compassion`,
      contentRefJson: {
        type: 'inline',
        value: 'Core teaching on mindfulness meditation and present moment awareness',
        metadata: {
          source: 'Traditional Buddhist teachings',
        },
      },
      tagsJson: ['mindfulness', 'meditation', 'awareness', 'buddhism'],
    },
  })

  const breathwork = await prisma.knowledgeItem.create({
    data: {
      communityId: 'sample-community',
      title: 'Breathwork for Nervous System Regulation',
      summaryMarkdown: `# Breathwork Science

Conscious breathing techniques can directly influence the autonomic nervous system, helping shift between sympathetic (fight/flight) and parasympathetic (rest/digest) states.

## Key Techniques
- Box breathing (4-4-4-4)
- Physiological sigh
- Coherent breathing
- Wim Hof method`,
      contentRefJson: {
        type: 'url',
        value: 'https://example.com/breathwork-research',
        metadata: {
          author: 'Various researchers',
        },
      },
      tagsJson: ['breathwork', 'nervous-system', 'physiology', 'stress-relief'],
    },
  })

  const gratitude = await prisma.knowledgeItem.create({
    data: {
      communityId: 'sample-community',
      title: 'Gratitude Practice and Neuroplasticity',
      summaryMarkdown: `# The Science of Gratitude

Research shows that regular gratitude practice can rewire neural pathways, leading to increased happiness, better relationships, and improved mental health.

## Benefits
- Increased positive emotions
- Improved sleep quality
- Enhanced empathy
- Reduced aggression
- Better physical health`,
      contentRefJson: {
        type: 'inline',
        value: 'Scientific research on gratitude and its effects on the brain',
        metadata: {
          field: 'neuroscience',
        },
      },
      tagsJson: ['gratitude', 'neuroplasticity', 'wellbeing', 'psychology'],
    },
  })

  const embodiment = await prisma.knowledgeItem.create({
    data: {
      communityId: 'sample-community',
      title: 'Embodiment and Somatic Intelligence',
      summaryMarkdown: `# Somatic Awareness

Embodiment practices recognize that the body holds wisdom and intelligence beyond cognitive understanding. Developing somatic awareness can lead to deeper self-knowledge and healing.

## Principles
- Body as source of wisdom
- Integration of mind-body
- Trauma stored in the body
- Movement as meditation`,
      contentRefJson: {
        type: 'inline',
        value: 'Teachings on embodiment and somatic experiencing',
        metadata: {
          tradition: 'Somatic therapy',
        },
      },
      tagsJson: ['embodiment', 'somatic', 'body-awareness', 'healing'],
    },
  })

  // Create ritual links
  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: mindfulness.id,
      ritualRefJson: {
        name: 'Daily Morning Meditation',
        description: '20-minute seated meditation practice every morning',
        frequency: 'Daily',
        duration: '20 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `This daily practice applies the principles of mindfulness to cultivate present moment awareness. The consistency of morning practice helps establish a foundation for mindful awareness throughout the day.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: mindfulness.id,
      ritualRefJson: {
        name: 'Mindful Walking',
        description: 'Walking meditation in nature or urban environments',
        frequency: 'Weekly',
        duration: '30-60 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `Mindful walking extends meditation practice into movement, helping practitioners maintain awareness during daily activities.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: breathwork.id,
      ritualRefJson: {
        name: 'Morning Box Breathing',
        description: '5 minutes of box breathing (4-4-4-4 pattern)',
        frequency: 'Daily',
        duration: '5 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `This practice directly applies breathwork principles to regulate the nervous system at the start of the day. The 4-4-4-4 pattern (inhale-hold-exhale-hold) creates coherence in the autonomic nervous system.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: breathwork.id,
      ritualRefJson: {
        name: 'Pre-Sleep Breathing Practice',
        description: 'Coherent breathing to prepare for rest',
        frequency: 'Nightly',
        duration: '10 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `Evening breathwork supports the shift into parasympathetic mode, preparing the body and mind for restorative sleep.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: gratitude.id,
      ritualRefJson: {
        name: 'Evening Gratitude Journaling',
        description: 'Write 3 things you are grateful for each evening',
        frequency: 'Daily',
        duration: '10 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `This simple practice leverages the neuroplasticity principles from gratitude research. Writing down three specific things creates stronger neural encoding than just thinking about them.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: gratitude.id,
      ritualRefJson: {
        name: 'Weekly Gratitude Circle',
        description: 'Community gathering to share gratitude',
        frequency: 'Weekly',
        duration: '60 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `The social dimension amplifies the benefits of gratitude practice. Sharing gratitude in community strengthens relationships and creates collective positive emotion.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: embodiment.id,
      ritualRefJson: {
        name: 'Morning Movement Practice',
        description: 'Somatic movement, yoga, or qigong',
        frequency: 'Daily',
        duration: '30 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `This practice cultivates somatic intelligence through conscious movement. The morning timing helps establish embodied awareness as a foundation for the day.`,
    },
  })

  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: embodiment.id,
      ritualRefJson: {
        name: 'Body Scan Check-in',
        description: 'Brief somatic awareness practice throughout the day',
        frequency: 'Multiple times daily',
        duration: '2-3 minutes',
      },
      relationshipType: 'applies_to',
      notesMarkdown: `Regular check-ins help develop continuous somatic awareness. This practice strengthens the mind-body connection throughout daily activities.`,
    },
  })

  // Create a cross-link showing how rituals can support multiple knowledge areas
  await prisma.knowledgeRitualLink.create({
    data: {
      knowledgeItemId: mindfulness.id,
      ritualRefJson: {
        name: 'Morning Movement Practice',
        description: 'Somatic movement, yoga, or qigong',
        frequency: 'Daily',
        duration: '30 minutes',
      },
      relationshipType: 'supports',
      notesMarkdown: `Movement practice supports mindfulness by creating opportunities for present moment awareness through physical sensation and breath.`,
    },
  })

  console.log('Database seeded successfully!')
  console.log(`Created ${4} knowledge items`)
  console.log(`Created ${9} ritual links`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
