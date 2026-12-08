import Header from './components/Header.jsx'
import Gallery from './components/Gallery.jsx'

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Gallery />
          <div className="text-slate-500">Información del producto (próximo paso)</div>
        </div>
      </main>
    </div>
  )
}

export default App