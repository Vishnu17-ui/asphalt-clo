import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
function InstagramIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
}
export default function Navbar() {
  const [open,setOpen] = useState(false); const {count} = useCart();
  const links = [['Shop','/shop'],['Collections','/collections'],['Custom','/custom'],['Wholesale','/wholesale'],['Our story','/about']];
  return <header className="site-header"><div className="announcement">COMPLIMENTARY DELIVERY ON SELECT ORDERS · MADE IN NEPAL</div><nav className="nav wrap"><button className="icon-btn mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><Link className="wordmark" to="/">ASPHALT<span>®</span></Link><div className={`nav-links ${open?'is-open':''}`}>{links.map(([label,path])=><NavLink key={path} to={path} onClick={()=>setOpen(false)}>{label}</NavLink>)}</div><div className="nav-actions"><a className="social-link" href="https://www.instagram.com/asphaltclo_np/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon/></a><Link to="/cart" className="cart-link"><ShoppingBag size={19}/><span>Bag ({count})</span></Link></div></nav></header>
}
