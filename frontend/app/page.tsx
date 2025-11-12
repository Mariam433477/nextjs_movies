import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          🎬 Movie App
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          A comprehensive Next.js application demonstrating different rendering strategies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/ssr" className="block">
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-2">SSR</h2>
            <p className="text-gray-400 mb-4">Server-Side Rendering</p>
            <p className="text-sm text-gray-500">
              Pages are rendered on the server for each request. Perfect for dynamic content that changes frequently.
            </p>
          </div>
        </Link>

        <Link href="/csr" className="block">
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-2">CSR</h2>
            <p className="text-gray-400 mb-4">Client-Side Rendering</p>
            <p className="text-sm text-gray-500">
              Pages are rendered in the browser using JavaScript. Great for interactive applications.
            </p>
          </div>
        </Link>

        <Link href="/ssg" className="block">
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-2">SSG</h2>
            <p className="text-gray-400 mb-4">Static Site Generation</p>
            <p className="text-sm text-gray-500">
              Pages are pre-rendered at build time. Ideal for content that doesn't change often.
            </p>
          </div>
        </Link>

        <Link href="/isr" className="block">
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-2">ISR</h2>
            <p className="text-gray-400 mb-4">Incremental Static Regeneration</p>
            <p className="text-sm text-gray-500">
              Static pages are regenerated in the background after a specified time interval.
            </p>
          </div>
        </Link>

        <Link href="/crud" className="block">
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-2">CRUD</h2>
            <p className="text-gray-400 mb-4">Create, Read, Update, Delete</p>
            <p className="text-sm text-gray-500">
              Full CRUD operations with a beautiful UI. Manage your movie collection.
            </p>
          </div>
        </Link>

        <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-lg p-6 border border-purple-700">
          <h2 className="text-2xl font-bold text-white mb-2">API Routes</h2>
          <p className="text-gray-300 mb-4">Next.js API Routes</p>
          <p className="text-sm text-gray-400">
            Check out the API routes at /api/movies for server-side CRUD operations.
          </p>
        </div>
      </div>
    </div>
  )
}

