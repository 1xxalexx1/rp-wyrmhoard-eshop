import CartItem from "../components/cart/CartItem";
import { useContext } from "react";
import { Link } from "react-router";
import { Cart } from "../Cart";

function CartContent() {
  const { cart } = useContext(Cart);

  const renderedCards = cart.map((item) => (
    <CartItem
      key={item.product.id}
      id={item.product.id}
      name={item.product.name}
      price={item.product.price}
      stock={item.product.stock}
      category={item.product.category}
      amount={item.amount}
    />
  ));

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-8 md:px-12">
      <div className="border-yellow-dim flex flex-wrap items-baseline justify-between gap-2 border-b pb-4">
        <h1 className="font-jac text-cream text-2xl leading-none">Your haul</h1>
        <p className="font-vt text-cream-muted text-sm">
          &gt; {cart.length} {cart.length === 1 ? "ware" : "wares"} claimed
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="border-yellow-dim bg-surface relative flex flex-col items-start gap-4 border px-6 pt-8 pb-6">
          <span className="text-cream-muted font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
            haul
          </span>
          <p className="font-vt text-cream-muted text-base leading-snug">
            &gt; nothing here yet. The wyrm is unimpressed.
          </p>
          <Link
            to="/products"
            className="text-ink bg-yellow border-yellow hover:bg-ink hover:text-yellow font-vt border px-5 py-1.5 text-base leading-none"
          >
            Browse the hoard -&gt;
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-6">{renderedCards}</div>
          <Link
            to="/products"
            className="font-vt text-cream-muted hover:text-yellow w-fit text-sm"
          >
            &lt;- back to the hoard
          </Link>
        </>
      )}
    </section>
  );
}

export default CartContent;
