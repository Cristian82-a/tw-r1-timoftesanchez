import { useState } from 'react'

const colores = [
  { nombre: 'Negro titanio', muestra: 'bg-slate-900' },
  { nombre: 'Blanco perla', muestra: 'bg-slate-100' },
  { nombre: 'Azul océano', muestra: 'bg-sky-600' },
]

function Estrella({ llena }) {
  return (
    <svg
      className={llena ? 'h-5 w-5 text-amber-400' : 'h-5 w-5 text-slate-300'}
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  )
}

function ProductInfo() {
  const [colorElegido, setColorElegido] = useState(0)
  const valoracion = 4

  return (
    <section className="flex flex-col">
      <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">Auriculares inalámbricos</p>
      <h1 className="mt-1 text-3xl font-bold text-slate-900 lg:text-4xl">TitaniumSound X1</h1>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex" role="img" aria-label={`Valoración: ${valoracion} de 5 estrellas`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Estrella key={n} llena={n <= valoracion} />
          ))}
        </div>
        <span className="text-sm text-slate-500">(128 opiniones)</span>
      </div>

      <p className="mt-4 text-3xl font-bold text-slate-900">149,99 €</p>

      <p className="mt-4 leading-relaxed text-slate-600">
        Auriculares de diadema con cancelación activa de ruido, hasta 40 horas de batería
        y sonido de alta resolución. Plegables, ligeros y con carga rápida por USB-C.
      </p>

      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-900">
          Color: <span className="font-normal text-slate-600">{colores[colorElegido].nombre}</span>
        </p>
        <div className="mt-3 flex gap-3">
          {colores.map((color, indice) => (
            <button
              key={color.nombre}
              type="button"
              onClick={() => setColorElegido(indice)}
              aria-label={color.nombre}
              aria-pressed={colorElegido === indice}
              className={
                colorElegido === indice
                  ? 'flex items-center gap-2 rounded-full border-2 border-sky-500 px-4 py-2 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-sky-300'
                  : 'flex items-center gap-2 rounded-full border-2 border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:border-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-300'
              }
            >
              <span className={`h-4 w-4 rounded-full ring-1 ring-slate-300 ${color.muestra}`}></span>
              <span className="hidden sm:inline">{color.nombre}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="mt-8 w-full rounded-xl bg-sky-600 py-3 text-lg font-semibold text-white shadow-md hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300 sm:w-auto sm:px-10"
      >
        Añadir al carrito
      </button>
    </section>
  )
}

export default ProductInfo