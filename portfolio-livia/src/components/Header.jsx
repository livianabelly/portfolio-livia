import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#inicio" className="brand">Livia Caveden</a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'nav nav-open' : 'nav'}>
          {navItems.map((item) => (
            <a key={item.id} href={'#' + item.id} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
