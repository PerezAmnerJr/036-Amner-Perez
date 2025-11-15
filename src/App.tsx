import React, { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import DetailModal from './components/DetailModal'

type FilterItem = {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
}

type DrinkDetail = {
  idDrink: string
  strDrink: string
  strCategory?: string
  strAlcoholic?: string
  strGlass?: string
  strInstructions?: string
  strDrinkThumb?: string
  [key: string]: any
}

function App() {
  const [items, setItems] = useState<DrinkDetail[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<DrinkDetail | null>(null)

  useEffect(() => {
    const fetchList = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Ordinary_Drink')
        const data = await res.json()
        const list: FilterItem[] = data.drinks ?? []
        // take first 15
        const first15 = list.slice(0, 15)

        // fetch detail for each to get description/instructions
        const detailsPromises = first15.map((it) =>
          fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${it.idDrink}`).then((r) => r.json())
        )
        const detailsResults = await Promise.all(detailsPromises)
        const detailed: DrinkDetail[] = detailsResults.map((r) => (r.drinks && r.drinks[0]) || null).filter(Boolean)
        setItems(detailed)
      } catch (err: any) {
        setError(err.message || 'Error fetching data')
      } finally {
        setLoading(false)
      }
    }

    fetchList()
  }, [])

  const openDetail = (id: string) => {
    const d = items.find((i) => i.idDrink === id) || null
    setSelected(d)
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Cocktail Dashboard</h1>
        <p className="subtitle">Mostrando bebidas de la categoría <strong>Ordinary Drink</strong></p>
      </header>

      {loading && <p className="info">Cargando bebidas...</p>}
      {error && <p className="error">{error}</p>}

      <main>
        <section className="grid">
          {items.map((it) => (
            <Card
              key={it.idDrink}
              id={it.idDrink}
              name={it.strDrink}
              thumb={it.strDrinkThumb}
              description={it.strInstructions?.slice(0, 90)}
              onClick={openDetail}
            />
          ))}
        </section>
      </main>

      <DetailModal item={selected} onClose={() => setSelected(null)} />
      <footer className="app-footer">API: thecocktaildb.com</footer>
    </div>
  )
}

export default App
