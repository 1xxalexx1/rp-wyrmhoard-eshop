import { Link } from "react-router";
import type { Category } from "../../types";

interface CardProps {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: Category;
}

const ItemCard = ({ id, name, price, stock, category }: CardProps) => {
  const stockLabel = stock > 0 ? `in stock: ${stock}` : "out of stock";
  const code = `WH-${String(id).padStart(4, "0")}`;

  return (
    <Link to={`/products/${id}`} className="group block h-full">
      <article className="border-yellow-dim bg-ink frame-interactive relative flex h-full flex-col justify-between gap-4 border px-3 pt-5 pb-3">
        <span className="text-cream-muted group-hover:text-yellow font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
          {category.name}
        </span>

        <div className="border-yellow-dim bg-surface relative flex aspect-square items-center justify-center border p-4">
          <span className="text-cream-muted font-vt absolute top-2 left-2.5 text-sm leading-none">
            {code}
          </span>
          <span className="text-cream-muted font-vt text-sm">[ no image ]</span>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-cream font-vt text-lg leading-tight">{name}</h2>
          <div className="font-vt flex items-baseline justify-between gap-2">
            <span className="text-yellow text-base">{price} gold</span>
            <span className="text-cream-muted text-sm">{stockLabel}</span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ItemCard;
