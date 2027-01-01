import { Link, useParams } from "react-router";
import { fetchProduct } from "../fetch";
import { useState, useEffect } from "react";
import type { Product, CartLine } from "../types";
import { Cart } from "../Cart";
import { useContext } from "react";
import CounterButton from "../components/general/CounterButton";

function ProductDetails() {
  const params = useParams();
  const [product, setProduct] = useState<Product>();
  const { cart, setCart } = useContext(Cart);
  const [amount, setAmount] = useState<number>(1);
  useEffect(() => {
    async function wait() {
      setProduct(await fetchProduct(Number(params.id)));
    }
    wait();
  }, [params.id]);

  if (!product) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-12 md:px-12">
        <p className="font-vt text-cream-muted text-base">
          &gt; fetching ware...
        </p>
      </section>
    );
  }

  const code = `WH-${String(product.id).padStart(4, "0")}`;
  const stockLabel =
    product.stock > 0 ? `in stock: ${product.stock}` : "out of stock";

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:px-12">
      <Link
        to="/products"
        className="font-vt text-cream-muted hover:text-yellow w-fit text-sm"
      >
        &lt;- back to the hoard
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
        <div className="border-yellow-dim bg-surface relative flex aspect-square items-center justify-center border p-6">
          <span className="text-cream-muted font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
            {product.category.name}
          </span>
          <span className="text-cream-muted font-vt absolute top-3 left-3 text-sm leading-none">
            {code}
          </span>
          <span className="text-cream-muted font-vt text-sm">[ no image ]</span>
        </div>

        <div className="border-yellow-dim bg-surface relative flex flex-col gap-5 border px-6 pt-8 pb-6">
          <span className="text-cream-muted font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
            details
          </span>
          <h1 className="font-jac text-cream text-2xl leading-none">
            {product.name}
          </h1>
          <div className="border-yellow-dim flex items-baseline justify-between border-y py-3">
            <span className="font-vt text-yellow text-lg">
              {product.price} gold
            </span>
            <span className="font-vt text-cream-muted text-sm">
              {stockLabel}
            </span>
          </div>
          <div className="flex flex-row justify-between">
            <p className="font-vt text-cream-muted text-sm">
              &gt; vault: {product.category.name.toLowerCase()}
            </p>

            <CounterButton
              maxVal={product.stock}
              state={amount}
              stateFunc={setAmount}
              isInStock={product.stock > 0}
            />

            <button
              className="text-ink bg-yellow border-yellow hover:bg-ink hover:text-yellow font-vt border px-5 py-1.5 text-base leading-none"
              type="button"
              onClick={() => {
                if (product.stock > 0) {
                  const nextCart = [...cart];
                  const index = nextCart.findIndex(
                    (x) => x.product.id == product.id,
                  );
                  const newLine: CartLine = {
                    product: product,
                    amount: amount,
                  };

                  if (index == -1) {
                    nextCart.push(newLine);
                  } else {
                    newLine.amount += nextCart[index].amount;
                    nextCart[index] = newLine;
                  }
                  newLine.amount = Math.min(newLine.amount, product.stock);
                  setCart(nextCart);
                }
              }}
            >
              {product.stock > 0 ? "Add to hoard" : "Out of stock :("}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
