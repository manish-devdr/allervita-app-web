export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 py-20">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to Allervita Web
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Modern web application built with Next.js 16, React 19, TypeScript, and Tailwind CSS.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-8 my-16">
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              ⚡ Fast & Responsive
            </h2>
            <p className="text-gray-600">
              Built on the latest Next.js with App Router and React Server Components for optimal performance.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              🎨 Tailwind CSS
            </h2>
            <p className="text-gray-600">
              Utility-first CSS framework for rapid UI development with a consistent design system.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              📱 Mobile First
            </h2>
            <p className="text-gray-600">
              Responsive design patterns that work seamlessly across all device sizes.
            </p>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ TypeScript for type safety</li>
            <li>✓ ESLint and Prettier configured</li>
            <li>✓ Path aliases (@/* for src/*)</li>
            <li>✓ CSS Modules ready</li>
            <li>✓ API Routes support</li>
          </ul>
        </section>

        <footer className="mt-20 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p>© 2026 Allervita. Built with modern web technologies.</p>
        </footer>
      </div>
    </main>
  )
}
