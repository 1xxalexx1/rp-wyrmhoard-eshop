interface ToggleProps {
  name: string;
  checked: boolean;
  stateFunc: (state: string[]) => void;
  state: string[];
}

function Toggle({ name, checked, stateFunc, state }: ToggleProps) {
  return (
    <label className="group font-vt text-cream hover:text-yellow flex cursor-pointer items-center gap-3 py-0.5 text-sm lowercase">
      <input
        type="checkbox"
        checked={checked}
        className="border-yellow-dim group-hover:border-yellow checked:border-yellow checked:bg-yellow text-ink grid size-5 shrink-0 appearance-none place-content-center border text-sm leading-none checked:before:content-['x']"
        onChange={() => {
          if (state.includes(name)) {
            stateFunc(state.filter((n) => n !== name));
          } else {
            stateFunc([...state, name]);
          }
        }}
      />
      <span className="leading-none">{name}</span>
    </label>
  );
}

export default Toggle;
