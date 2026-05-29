import NavLogo from './components/NavLogo'

export default function Home() {
  return (
    <div className="min-h-screen bg-sand font-sans text-forest">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-sand px-6 pt-6">
        <div className="mx-auto max-w-5xl flex items-center gap-8 px-6 py-3">
          <NavLogo />
          <div className="flex gap-6 text-sm text-forest/60">
            <a href="#services" className="hover:text-forest transition-colors">Services</a>
            <a href="#about" className="hover:text-forest transition-colors">About</a>
            <a href="#contact" className="hover:text-forest transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-6">
        <div className="mx-auto max-w-5xl px-10 py-14">
          <div className="mb-8 font-serif text-5xl text-forest/80">
            almo.
          </div>
          <h1 className="font-serif text-6xl leading-[1.1] tracking-tight mb-8 max-w-2xl">
            Stop pretending you know how to use AI.
            <br />
            <strong>Let us teach you.</strong>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-forest/70 mb-10">
            We'll teach your team how to use the tools that actually matter, organise your data so AI can work with it, and automate the parts of your business that shouldn't need a human.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-forest px-6 py-3 text-sm font-medium text-sand transition-opacity hover:opacity-80"
          >
            Book a workshop →
          </a>
        </div>
      </section>

      {/* Services strip */}
      <section id="services" className="px-6 py-3">
        <div className="mx-auto max-w-5xl px-10">
          <div className="border-t border-sage/20">
            <a href="#teach" className="flex flex-col gap-1 border-b border-sage/20 py-5 transition-colors duration-150 hover:bg-mist sm:grid sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-12">
              <span className="font-serif text-xl font-normal text-forest">Teach</span>
              <span className="max-w-[55ch] text-sm leading-relaxed text-forest/60">We train your team to use AI properly — not just prompting, but knowing when not to.</span>
            </a>
            <a href="#data" className="flex flex-col gap-1 border-b border-sage/20 py-5 transition-colors duration-150 hover:bg-mist sm:grid sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-12">
              <span className="font-serif text-xl font-normal text-forest">Data</span>
              <span className="max-w-[55ch] text-sm leading-relaxed text-forest/60">We structure your business knowledge so it&apos;s portable and not locked to any single platform.</span>
            </a>
            <a href="#automate" className="flex flex-col gap-1 border-b border-sage/20 py-5 transition-colors duration-150 hover:bg-mist sm:grid sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-12">
              <span className="font-serif text-xl font-normal text-forest">Automate</span>
              <span className="max-w-[55ch] text-sm leading-relaxed text-forest/60">We find the unglamorous internal tasks that shouldn&apos;t need a human and automate them.</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 1 — Teach */}
      <section id="teach" className="px-6 py-3">
        <div className="mx-auto max-w-5xl px-10 py-14">
          <h2 className="font-serif text-4xl leading-tight mb-6 max-w-2xl">
            Most teams are already using AI wrong. They just don't know it yet.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-forest/70 mb-6">
            Your people are getting mediocre outputs and quietly concluding that AI isn't that useful. The problem isn't the tool — it's that nobody taught them how to use it.
          </p>
          <p className="text-sm italic text-forest/50">
            The gap between using AI and using it well is bigger than you think.
          </p>
        </div>
      </section>

      {/* Section 2 — Data */}
      <section id="data" className="px-6 py-3">
        <div className="mx-auto max-w-5xl px-10 py-14">
          <h2 className="font-serif text-4xl leading-tight mb-6 max-w-2xl">
            Everyone is rushing to sign with a platform. That might be the most expensive decision they ever make.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-forest/70 mb-6">
            The provider you lock into today could be acquired, pivoted, or priced out of reach. almo data keeps your business knowledge portable — owned by you, not a platform.
          </p>
          <p className="text-sm italic text-forest/50">
            Lock-in is the enemy of agility.
          </p>
        </div>
      </section>

      {/* Section 3 — Automate */}
      <section id="automate" className="px-6 py-3">
        <div className="mx-auto max-w-5xl px-10 py-14">
          <h2 className="font-serif text-4xl leading-tight mb-6 max-w-2xl">
            Ignore the hype. Agents can't do everything — but they can do more than you're letting them.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-forest/70 mb-6">
            There are real, unglamorous tasks inside your business right now that should never need a human. We'll find them, automate them properly, and build on that foundation over time.
          </p>
          <p className="text-sm italic text-forest/50">
            The best automation isn't the most impressive one. It's the one your team actually uses.
          </p>
        </div>
      </section>

      {/* Closing */}
      <section id="contact" className="px-6 py-6 pb-12">
        <div className="mx-auto max-w-5xl px-10 py-14">
          <h2 className="font-serif text-4xl leading-tight mb-8">
            AI is moving fast. The first step is simpler than you think.
          </h2>
          <a
            href="mailto:ottoohey@gmail.com"
            className="inline-flex items-center gap-2 rounded-md bg-forest px-6 py-3 text-sm font-medium text-sand transition-opacity hover:opacity-80"
          >
            Book a workshop →
          </a>
        </div>
      </section>

    </div>
  );
}
