import { Link } from "react-router";

function Home() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-[1.15fr_1fr] md:px-12 md:py-20">
      <div className="flex flex-col gap-4">
        <p className="font-vt text-cream-muted text-sm leading-none">
          &gt; hoarders of tabletop curios
        </p>
        <h1 className="font-jac text-cream text-2xl leading-none md:text-3xl">
          Instruments for the long night.
        </h1>
        <p className="font-vt text-cream-muted max-w-lg text-base leading-snug">
          Dice, rulebooks, modules, miniatures and trays for the table that
          outlasts the candle. Inspected by hand, shipped promptly, and never
          cursed. We checked twice.
        </p>
        <div className="mt-2 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="text-ink bg-yellow border-yellow hover:bg-ink hover:text-yellow font-vt border px-5 py-1.5 text-base leading-none"
          >
            Browse the hoard -&gt;
          </Link>
          <Link
            to="/products"
            className="text-cream bg-ink border-yellow-dim hover:bg-yellow hover:text-ink hover:border-yellow font-vt border px-5 py-1.5 text-base leading-none"
          >
            Today&apos;s featured
          </Link>
        </div>
      </div>

      <div className="border-yellow-dim bg-surface relative flex aspect-16/10 items-center justify-center border p-6">
        <span className="text-cream-muted font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
          the hoard
        </span>
        <span className="text-cream-muted font-vt bg-ink absolute top-0 right-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
          fig. 01
        </span>
        <span className="text-cream-muted font-vt text-sm">
          [ engraving pending ]
        </span>
      </div>
    </section>
  );
}

export default Home;
