const especificaciones = [
  { nombre: 'Tipo', valor: 'Diadema, circumaurales' },
  { nombre: 'Conexión', valor: 'Bluetooth 5.3 y cable jack 3,5 mm' },
  { nombre: 'Cancelación de ruido', valor: 'Activa (ANC) con modo ambiente' },
  { nombre: 'Batería', valor: 'Hasta 40 horas (30 h con ANC)' },
  { nombre: 'Carga', valor: 'USB-C, 10 min = 5 horas de uso' },
  { nombre: 'Drivers', valor: '40 mm, respuesta 20 Hz – 40 kHz' },
  { nombre: 'Micrófono', valor: '4 micrófonos con reducción de ruido' },
  { nombre: 'Peso', valor: '250 g' },
]

function Specs() {
  return (
    <section className="mt-16" aria-labelledby="titulo-specs">
      <h2 id="titulo-specs" className="text-2xl font-bold text-slate-900">Especificaciones técnicas</h2>
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="sr-only">Especificaciones técnicas de los auriculares TitaniumSound X1</caption>
          <tbody>
            {especificaciones.map((spec) => (
              <tr key={spec.nombre} className="border-b border-slate-100 last:border-0 odd:bg-slate-50">
                <th scope="row" className="w-2/5 px-4 py-3 font-semibold text-slate-700 sm:px-6">
                  {spec.nombre}
                </th>
                <td className="px-4 py-3 text-slate-600 sm:px-6">{spec.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Specs