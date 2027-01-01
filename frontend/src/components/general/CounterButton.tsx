interface CounterProps {
  maxVal: number;
  stateFunc: (state: number) => void;
  state: number;
  isInStock: boolean;
}

function CounterButton({ maxVal, stateFunc, state, isInStock }: CounterProps) {
  return (
    <div
      className={
        isInStock
          ? "border-yellow-dim bg-ink font-vt inline-flex items-stretch border text-base leading-none"
          : "hidden"
      }
    >
      <button
        className={
          isInStock && state > 1
            ? "border-yellow-dim text-cream hover:bg-yellow hover:text-ink cursor-pointer border-r px-3 py-1.5"
            : "border-yellow-dim text-cream-muted/40 cursor-not-allowed border-r px-3 py-1.5"
        }
        onClick={() => {
          if (state - 1 > 0 && isInStock) {
            stateFunc(state - 1);
          }
        }}
      >
        -
      </button>
      <div className="text-cream flex min-w-10 items-center justify-center px-2">
        {state}
      </div>
      <button
        className={
          isInStock && state < maxVal
            ? "border-yellow-dim text-cream hover:bg-yellow hover:text-ink cursor-pointer border-l px-3 py-1.5"
            : "border-yellow-dim text-cream-muted/40 cursor-not-allowed border-l px-3 py-1.5"
        }
        onClick={() => {
          if (state + 1 <= maxVal && isInStock) {
            stateFunc(state + 1);
          }
        }}
      >
        +
      </button>
    </div>
  );
}

export default CounterButton;
