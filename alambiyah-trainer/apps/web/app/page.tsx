export default function Home() {
  return (
    <div className="container-tight flex min-h-screen flex-col">
      {/* ─── Navigation ─────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between py-8">
        <span className="text-sm font-medium tracking-tight">Alambiyah</span>
        <nav className="flex items-center gap-8 text-sm text-muted">
          <a href="#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#stack" className="transition-colors hover:text-foreground">
            Stack
          </a>
        </nav>
      </header>

      {/* ─── Hero ────────────────────────────────────────────────────────── */}
      <main className="flex flex-1 flex-col items-center justify-center py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-light tracking-tight sm:text-5xl">
            Alambiyah Trainer
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            AI-powered personal trainer platform.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Chat with an AI trainer &mdash; create workouts, log exercises,
            track progress, and receive personalized recommendations.
          </p>
        </div>

        {/* ─── Tech Stack ────────────────────────────────────────────────── */}
        <section
          id="stack"
          className="mt-24 w-full max-w-lg border-t border-border pt-16"
        >
          <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-sm">
            <div>
              <span className="text-muted-foreground">Backend</span>
              <p className="mt-1 font-medium">NestJS</p>
            </div>
            <div>
              <span className="text-muted-foreground">Database</span>
              <p className="mt-1 font-medium">Supabase PostgreSQL</p>
            </div>
            <div>
              <span className="text-muted-foreground">Cache</span>
              <p className="mt-1 font-medium">Upstash Redis</p>
            </div>
            <div>
              <span className="text-muted-foreground">AI</span>
              <p className="mt-1 font-medium">Provider-ready</p>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Alambiyah Trainer &mdash; Built with NestJS &amp; Next.js
      </footer>
    </div>
  );
}
