import { Link } from "react-router";
import svg from "/src/assets/wyrmhoard-mark-currentcolor.svg?raw";

const Footer = () => {
  return (
    <footer className="border-t-yellow-dim bg-ink border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-4">
              <div
                className="text-yellow size-12 shrink-0 [&>svg]:size-full"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
              <span className="font-jac text-cream text-2xl leading-none">
                wyrmhoard
              </span>
            </Link>
            <p className="font-vt text-cream-muted max-w-md text-sm leading-snug">
              Dice, books, miniatures and tools for the table. Packed with care and 
              dispatched promptly.
            </p>
          </div>

          <div className="font-vt border-yellow-dim bg-surface relative flex flex-col gap-1 border px-4 pt-5 pb-3 text-sm">
            <span className="bg-ink text-cream-muted absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 leading-none">
              vaults
            </span>
            <Link to="/products" className="text-cream hover:text-yellow">
              dice
            </Link>
            <Link to="/products" className="text-cream hover:text-yellow">
              books
            </Link>
            <Link to="/products" className="text-cream hover:text-yellow">
              minis
            </Link>
            <Link to="/products" className="text-cream hover:text-yellow">
              accessories
            </Link>
          </div>

          <div className="font-vt border-yellow-dim bg-surface relative flex flex-col gap-1 border px-4 pt-5 pb-3 text-sm">
            <span className="bg-ink text-cream-muted absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 leading-none">
              hoard
            </span>
            <Link to="/" className="text-cream hover:text-yellow">
              home
            </Link>
            <Link to="/products" className="text-cream hover:text-yellow">
              browse all wares
            </Link>
          </div>
        </div>

        <div className="font-vt border-yellow-dim bg-surface relative flex flex-col gap-3 border px-5 pt-6 pb-5 text-sm">
          <span className="bg-ink text-cream-muted absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 leading-none">
            mailing list
          </span>
          <p className="text-cream-muted leading-snug">
            Occasional dispatches when new curios enter the hoard. No curses, no
            daily scrolls.
          </p>
          <div className="border-yellow-dim bg-ink text-cream-muted flex max-w-md items-center gap-2 border px-3 py-1.5">
            <span className="text-yellow">&raquo;</span>
            <span>you@example.com</span>
          </div>
        </div>

        <div className="font-vt text-cream-muted border-yellow-dim flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm">
          <span>&copy; 2026 wyrmhoard</span>
          <span>Guarded. Mostly.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
