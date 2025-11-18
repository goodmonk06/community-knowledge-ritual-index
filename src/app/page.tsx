import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>Knowledge & Ritual Index</h1>
        <p>Index of applied knowledge and associated rituals/practices</p>
      </header>

      <div className="grid">
        <div className="card">
          <h2>Knowledge Items</h2>
          <p>Browse and manage knowledge items - articles, teachings, and concepts.</p>
          <Link href="/knowledge" className="button">
            View Knowledge Items
          </Link>
        </div>

        <div className="card">
          <h2>Create New</h2>
          <p>Add new knowledge items to the index.</p>
          <Link href="/knowledge/new" className="button">
            Create Knowledge Item
          </Link>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>About This Index</h2>
        <p>
          This application serves as an index connecting knowledge items (articles, teachings, concepts)
          with their associated rituals and practices. It helps communities track how knowledge is
          applied through specific rituals, and conversely, which knowledge supports each ritual.
        </p>
        <h3>Key Features</h3>
        <ul style={{ marginLeft: '2rem' }}>
          <li>Create and manage knowledge items with markdown content</li>
          <li>Link knowledge to rituals with explicit relationship types</li>
          <li>Track whether rituals support, originate from, or apply knowledge</li>
          <li>Browse connections between knowledge and practice</li>
        </ul>
      </div>
    </div>
  )
}
