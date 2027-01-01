import { createContext } from "react";
import type { CartLine } from "./types";

interface CartObj {
  cart: CartLine[];
  setCart: (cart: CartLine[]) => void;
}

export const Cart = createContext<CartObj>({ cart: [], setCart: () => {} });
