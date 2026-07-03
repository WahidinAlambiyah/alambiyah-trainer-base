export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="text-sm font-medium tracking-tight">Alambiyah Trainer</span>
          <nav className="flex items-center gap-6">
            <a
              href="http://localhost:3001/api/docs"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              API Docs
            </a>
            <a
              href="http://localhost:3001/health"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              Health
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-32">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Alambiyah Trainer
          </h1>
          <p className="mt-6 text-lg text-muted">
            AI-powered personal trainer platform.
          </p>
        </div>
      </section>

      {/* Tech Stack */}
      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px border-border sm:grid-cols-3">
          <div className="border-b border-border px-6 py-8 sm:border-b-0 sm:border-r">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">Backend</p>
            <p className="mt-2 text-sm text-foreground">NestJS</p>
          </div>
          <div className="border-b border-border px-6 py-8 sm:border-b-0 sm:border-r">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">Database</p>
            <p className="mt-2 text-sm text-foreground">Supabase PostgreSQL</p>
          </div>
          <div className="border-b border-border px-6 py-8 sm:border-b-0">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">Cache</p>
            <p className="mt-2 text-sm text-foreground">Upstash Redis</p>
          </div>
          <div className="border-b border-border px-6 py-8 sm:border-b-0 sm:border-r">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">AI</p>
            <p className="mt-2 text-sm text-foreground">Provider-ready</p>
          </div>
          <div className="border-b border-border px-6 py-8 sm:border-b-0 sm:border-r">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">Frontend</p>
            <p className="mt-2 text-sm text-foreground">Next.js</p>
          </div>
          <div className="px-6 py-8">
            <p className="text-xs font-medium uppercase tracking-widest text-muted">Auth</p>
            <p className="mt-2 text-sm text-foreground">JWT</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
