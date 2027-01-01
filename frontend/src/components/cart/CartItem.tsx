import { Link } from "react-router";
import type { Category } from "../../types";
import { Cart } from "../../Cart";
import { useContext } from "react";
import CounterButton from "../general/CounterButton";

interface CartProp {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: Category;
  amount: number;
}

const CartItem = ({ id, name, price, stock, category, amount }: CartProp) => {
  const stockLabel = stock > 0 ? `in stock: ${stock}` : "out of stock";
  const code = `WH-${String(id).padStart(4, "0")}`;
  const { cart, setCart } = useContext(Cart);

  const changeAmount = (newAmount: number) => {
    const newCart = cart.map((x) => {
      if (x.product.id == id) {
        return { ...x, amount: newAmount };
      } else {
        return x;
      }
    });
    setCart(newCart);
  };

  return (
    <article className="border-yellow-dim bg-ink frame-interactive relative flex flex-col gap-4 border px-3 pt-5 pb-3 sm:flex-row sm:items-center">
      <span className="text-cream-muted font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
        {category.name}
      </span>

      <div className="flex min-w-0 flex-1 gap-4">
        <div className="border-yellow-dim bg-surface flex size-28 shrink-0 items-center justify-center border p-2 text-center">
          <span className="text-cream-muted font-vt text-sm leading-none">
            [ no image ]
          </span>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-1">
          <span className="text-cream-muted font-vt text-sm leading-none">
            {code}
          </span>
          <Link
            to={`/products/${id}`}
            className="text-cream hover:text-yellow font-vt text-lg leading-tight"
          >
            {name}
          </Link>
          <div className="font-vt flex flex-wrap items-baseline gap-x-4">
            <span className="text-yellow text-base">{price} gold each</span>
            <span className="text-cream-muted text-sm">{stockLabel}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <CounterButton
          maxVal={stock}
          state={amount}
          stateFunc={changeAmount}
          isInStock={stock > 0}
        />
        <button
          type="button"
          aria-label={`remove ${name} from your haul`}
          className="border-yellow-dim bg-ink text-cream-muted hover:border-yellow hover:bg-yellow hover:text-ink font-vt ml-auto flex size-12 shrink-0 cursor-pointer items-center justify-center border text-base leading-none sm:ml-0 md:size-[41px]"
          onClick={() => {
            setCart(cart.filter((x) => x.product.id != id));
          }}
        >
          x
        </button>
      </div>
    </article>
  );
};

export default CartItem;
// get current item and remove it from the cart array
