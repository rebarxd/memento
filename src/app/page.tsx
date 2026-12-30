
import Link from "next/link";

const categories = [
  {
    number: "01",
    name: "Anime",
    description: "Animated stories from Japan",
  },
  {
    number: "02",
    name: "Manga",
    description: "Stories told through panels",
  },
  {
    number: "03",
    name: "Manhwa",
    description: "Korean illustrated stories",
  },
  {
    number: "04",
    name: "Manhua",
    description: "Chinese illustrated stories",
  },
  {
    number: "05",
    name: "Movies",
    description: "Stories on the big screen",
  },
  {
    number: "06",
    name: "TV Series",
    description: "Stories across episodes",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <Link
            href="/"
            className="font-heading text-2xl font-semibold tracking-tight"
          >
            memento<span className="text-primary">.</span>
          </Link>

          <nav className="hidden items-center gap-10 text-sm text-muted-foreground md:flex">
            <Link href="#collection" className="hover:text-foreground">
              Collection
            </Link>
            <Link href="#journal" className="hover:text-foreground">
              Journal
            </Link>
            <Link href="#about" className="hover:text-foreground">
              About
            </Link>
          </nav>

          <Link
            href="#collection"
            className="border border-border px-5 py-2.5 text-xs tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            EXPLORE
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-28 pt-28 lg:px-12 lg:pb-36 lg:pt-40">
        <div className="max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.3em] text-primary">
            A personal media journal
          </p>

          <h1 className="font-heading text-5xl leading-[1.15] tracking-tight sm:text-6xl lg:text-8xl">
            Stories worth
            <br />
            <span className="italic text-primary">remembering.</span>
          </h1>

          <p className="mt-9 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            A personal space to collect the stories you experience,
            preserve the moments that move you, and remember the
            worlds you never want to forget.
          </p>

          <div className="mt-12 flex items-center gap-8">
            <Link
              href="#collection"
              className="bg-primary px-7 py-4 text-xs font-semibold tracking-widest text-primary-foreground transition-opacity hover:opacity-80"
            >
              EXPLORE COLLECTION
            </Link>

            <Link
              href="#about"
              className="text-xs tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              ABOUT MEMENTO ↗
            </Link>
          </div>
        </div>

        <div className="mt-28 flex items-center justify-between border-t border-border pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Every story leaves something behind.
          </p>

          <p className="font-mono text-xs text-muted-foreground">
            EST. 2026
          </p>
        </div>
      </section>

      {/* Collection */}
      <section
        id="collection"
        className="border-t border-border bg-card/40"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">
                The archive
              </p>

              <h2 className="font-heading text-4xl sm:text-5xl">
                Your collection.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              Every medium has a story to tell. Find a place for
              everything you have watched, read, and experienced.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.number}
                className="group border-b border-r border-border p-8 transition-colors hover:bg-secondary/60 sm:p-10"
              >
                <p className="font-mono text-xs text-primary">
                  {category.number}
                </p>

                <h3 className="mt-10 font-heading text-3xl transition-colors group-hover:text-primary">
                  {category.name}
                </h3>

                <p className="mt-3 text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal */}
      <section id="journal" className="mx-auto max-w-7xl px-6 py-28 lg:px-12">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">
          Personal reflections
        </p>

        <h2 className="font-heading text-4xl sm:text-5xl">
          Beyond the experience.
        </h2>

        <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
          Some stories deserve more than a rating. This is where
          thoughts, reflections, and personal reviews find their place.
        </p>

        <div className="mt-12 border-y border-border py-10">
          <p className="font-heading text-2xl italic text-muted-foreground">
            A space for the stories that stay with you.
          </p>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-t border-border bg-card/40"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">
            About
          </p>

          <h2 className="max-w-3xl font-heading text-4xl leading-tight sm:text-5xl">
            Not everything we experience should be forgotten.
          </h2>

          <p className="mt-8 max-w-xl text-sm leading-8 text-muted-foreground">
            Memento is a personal archive of stories, ideas, and
            experiences. Built to remember what matters, one story
            at a time.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center lg:px-12">
          <p className="font-heading text-lg text-foreground">
            memento<span className="text-primary">.</span>
          </p>

          <p>Stories worth remembering.</p>

          <p>© 2026 Memento</p>
        </div>
      </footer>
    </main>
  );
}
