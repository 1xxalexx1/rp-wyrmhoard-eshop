import ItemCard from "../components/products/ItemCard";
import FilterSidebar from "../components/sidebar/FilterSidebar";
import { useState, useEffect } from "react";
import type { Product, Category } from "../types";
import { fetchProducts, fetchCategories } from "../fetch";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<string[]>([]);
  const [allCategories, setAllCategories] = useState<Category[]>([]);

  useEffect(() => {
    async function wait() {
      setAllCategories(await fetchCategories());
    }
    wait();
  }, []);

  useEffect(() => {
    async function wait() {
      setProducts(await fetchProducts(filters));
    }
    wait();
  }, [filters]);

  const renderedCards = products.map((product) => (
    <ItemCard
      key={product.id}
      id={product.id}
      name={product.name}
      price={product.price}
      stock={product.stock}
      category={product.category}
    />
  ));

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-8 md:px-12">
      <div className="border-yellow-dim flex flex-wrap items-baseline justify-between gap-2 border-b pb-4">
        <h1 className="font-jac text-cream text-2xl leading-none">The hoard</h1>
        <p className="font-vt text-cream-muted text-sm">
          &gt; showing {products.length} wares
        </p>
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        <FilterSidebar
          categories={allCategories}
          filterStateFunc={setFilters}
          filterState={filters}
        />
        <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {renderedCards}
        </div>
      </div>
    </section>
  );
}

export default Products;
