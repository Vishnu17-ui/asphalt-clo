import { createContext, useContext, useMemo, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const add = (product, size = 'M') => setItems(old => {
    const found = old.find(x => x.id === product.id && x.size === size);
    return found ? old.map(x => x.id === product.id && x.size === size ? { ...x, qty: x.qty + 1 } : x) : [...old, { ...product, size, qty: 1 }];
  });
  const remove = (id, size) => setItems(old => old.filter(x => !(x.id === id && x.size === size)));
  const update = (id, size, qty) => setItems(old => qty < 1 ? old.filter(x => !(x.id === id && x.size === size)) : old.map(x => x.id === id && x.size === size ? { ...x, qty } : x));
  const value = useMemo(() => ({ items, add, remove, update, count: items.reduce((n,x)=>n+x.qty,0), subtotal: items.reduce((n,x)=>n+x.price*x.qty,0) }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
