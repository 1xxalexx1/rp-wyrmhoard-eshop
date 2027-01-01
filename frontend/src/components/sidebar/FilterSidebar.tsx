import { useState } from "react";
import Toggle from "../general/Toggle";
import type { Category } from "../../types";

interface FilterProps {
  categories: Category[];
  filterStateFunc: (state: string[]) => void;
  filterState: string[];
}

function FilterSidebar({
  categories,
  filterStateFunc,
  filterState,
}: FilterProps) {
  const renderedCatToggles = categories.map((cat) => (
    <Toggle
      key={cat.id}
      name={cat.name}
      checked={filterState.includes(cat.name)}
      stateFunc={filterStateFunc}
      state={filterState}
    />
  ));

  const [open, setOpen] = useState(true);

  const opened = open ? "v" : ">";

  return (
    <aside className="w-full shrink-0 md:w-56">
      <div className="border-yellow-dim bg-surface relative border px-5 pt-6 pb-5">
        <span className="text-cream-muted font-vt bg-ink absolute top-0 left-3 z-10 -translate-y-1/2 px-1.5 text-sm leading-none">
          filters
        </span>
        <div className="font-vt text-sm">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="panel-inside"
            className="font-vt text-yellow hover:text-cream flex w-full cursor-pointer items-center gap-2 text-left text-sm leading-none"
            onClick={() => setOpen(!open)}
          >
            <span>{opened}</span>
            <span>vault</span>
          </button>
          <div
            id="panel-inside"
            hidden={!open}
            className="mt-3 flex flex-col gap-1.5"
          >
            {renderedCatToggles}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default FilterSidebar;
