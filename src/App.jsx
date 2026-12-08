import Header from './components/Header.jsx'
import Gallery from './components/Gallery.jsx'
import ProductInfo from './components/ProductInfo.jsx'
import Specs from './components/Specs.jsx'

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
      </main>
    </div>
  )
}

export default App