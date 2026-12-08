import { useState } from 'react'

const imagenes = [
  { src: 'https://placehold.co/800x800/0f172a/38bdf8?text=Vista+frontal', alt: 'Auriculares TitaniumSound X1, vista frontal' },
  { src: 'https://placehold.co/800x800/1e293b/f8fafc?text=Vista+lateral', alt: 'Auriculares TitaniumSound X1, vista lateral' },
  { src: 'https://placehold.co/800x800/334155/fde047?text=Estuche', alt: 'Auriculares TitaniumSound X1 dentro de su estuche' },
  { src: 'https://placehold.co/800x800/e2e8f0/0f172a?text=Detalle', alt: 'Detalle de las almohadillas de los auriculares' },
]

function Gallery() {
  const [seleccionada, setSeleccionada] = useState(0)

  return (
    <section aria-label="Galería de imágenes del producto">
      <img
        src={imagenes[seleccionada].src}
        alt={imagenes[seleccionada].alt}
        className="w-full aspect-square object-cover rounded-2xl shadow-md"
      />

      <div className="mt-4 grid grid-cols-4 gap-3">
        {imagenes.map((imagen, indice) => (
          <button
            key={imagen.src}
            type="button"
            onClick={() => setSeleccionada(indice)}
            aria-label={`Ver imagen ${indice + 1}: ${imagen.alt}`}
            aria-pressed={seleccionada === indice}
            className={
              seleccionada === indice
                ? 'rounded-xl ring-4 ring-sky-500 overflow-hidden focus:outline-none'
                : 'rounded-xl ring-1 ring-slate-200 overflow-hidden opacity-70 hover:opacity-100 focus:outline-none focus:ring-4 focus:ring-sky-300'
            }
          >
            <img src={imagen.src} alt="" className="w-full aspect-square object-cover" />
          </button>
        ))}
      </div>
    </section>
  )
}

export default Gallery