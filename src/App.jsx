import Header from './components/Header.jsx'
import Gallery from './components/Gallery.jsx'
import ProductInfo from './components/ProductInfo.jsx'
import Specs from './components/Specs.jsx'
import Reviews from './components/Reviews.jsx'

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <Gallery />
          <ProductInfo />
        </div>
        <Specs />
        <Reviews />
      </main>
      <footer className="mt-16 bg-slate-900 py-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} TitaniumSound · Ejercicio TW-R1 hecho con React y Tailwind CSS
      </footer>
    </div>
  )
}

export default App