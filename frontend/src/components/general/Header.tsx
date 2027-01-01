import { Link } from "react-router";
import mark from "/src/assets/wyrmhoard-mark-currentcolor.svg?raw";
import { useContext } from "react";
import { Cart } from "../../Cart";

const Header = () => {
  const cart = useContext(Cart);
  let sum: number = 0;
  cart.cart.forEach((item) => (sum += item.amount));
  return (
    <header className="border-b-yellow-dim bg-ink border-b">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3 md:px-12">
        <Link to="/" className="flex items-center gap-2">
          <div
            className="text-yellow size-6 shrink-0 [&>svg]:size-full"
            dangerouslySetInnerHTML={{ __html: mark }}
          />
          <span className="text-cream font-jac text-xl leading-none">
            wyrmhoard
          </span>
        </Link>

        <nav className="text-cream-muted font-vt flex items-center gap-6 text-sm">
          <Link to="/products" className="hover:text-yellow">
            dice
          </Link>
          <Link to="/products" className="hover:text-yellow">
            books
          </Link>
          <Link to="/products" className="hover:text-yellow">
            minis
          </Link>
          <Link to="/products" className="hover:text-yellow">
            accessories
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="bg-surface border-yellow-dim font-vt flex items-center gap-1.5 border px-3 py-1 text-sm leading-none">
            <span className="text-yellow">@ wyrm &raquo;</span>
            <span
              className="bg-yellow cursor-blink inline-block h-3.5 w-2"
              aria-hidden="true"
            />
            <span className="text-cream-muted pr-6">search</span>
          </div>

          <Link to="/cart" className="group">
            <div className="border-yellow-dim frame-interactive relative border px-3 py-1 text-sm leading-none">
              <span className="text-cream-muted font-vt bg-ink group-hover:text-yellow absolute top-0 left-2 z-10 -translate-y-1/2 px-1 text-sm leading-none">
                haul
              </span>
              <div className="text-cream font-vt">items [{sum}]</div>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
