import { useState } from 'react'

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const enlaces = ['Inicio', 'Auriculares', 'Ofertas', 'Contacto']

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-10 shadow-md">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight">
          Titanium<span className="text-sky-400">Sound</span>
        </a>

        <nav className="hidden md:flex gap-8" aria-label="Menú principal">
          {enlaces.map((enlace) => (
            <a
              key={enlace}
              href="#"
              className="text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-400 rounded"
            >
              {enlace}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            {menuAbierto ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuAbierto && (
        <nav id="menu-movil" className="md:hidden border-t border-slate-700 px-4 pb-4" aria-label="Menú móvil">
          {enlaces.map((enlace) => (
            <a
              key={enlace}
              href="#"
              className="block py-2 text-slate-300 hover:text-white"
            >
              {enlace}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header