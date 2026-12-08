const opiniones = [
  {
    id: 1,
    autor: 'Laura M.',
    fecha: 'Noviembre 2026',
    puntuacion: 5,
    texto: 'La cancelación de ruido es increíble. Los uso en el tren todos los días y la batería me dura toda la semana.',
  },
  {
    id: 2,
    autor: 'Javier R.',
    fecha: 'Octubre 2026',
    puntuacion: 4,
    texto: 'Muy cómodos y suenan genial. Le quito una estrella porque el estuche es algo grande para llevar en la mochila.',
  },
  {
    id: 3,
    autor: 'Marta G.',
    fecha: 'Septiembre 2026',
    puntuacion: 5,
    texto: 'Calidad-precio inmejorable. La carga rápida por USB-C me ha salvado más de una vez antes de salir de casa.',
  },
]

function Reviews() {
  return (
    <section className="mt-16" aria-labelledby="titulo-opiniones">
      <h2 id="titulo-opiniones" className="text-2xl font-bold text-slate-900">Opiniones de clientes</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {opiniones.map((opinion) => (
          <article
            key={opinion.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700"
                aria-hidden="true"
              >
                {opinion.autor.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{opinion.autor}</h3>
                <p className="text-xs text-slate-500">{opinion.fecha}</p>
              </div>
            </div>
            <p className="mt-3 text-amber-400" aria-label={`${opinion.puntuacion} de 5 estrellas`}>
              {'★'.repeat(opinion.puntuacion)}
              <span className="text-slate-300">{'★'.repeat(5 - opinion.puntuacion)}</span>
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">{opinion.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Reviews