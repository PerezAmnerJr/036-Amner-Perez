import React from 'react'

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

type Props = {
  item: DrinkDetail | null
  onClose: () => void
}

export default function DetailModal({ item, onClose }: Props) {
  if (!item) return null

  // Collect ingredient/measure pairs
  const ingredients: string[] = []
  for (let i = 1; i <= 15; i++) {
    const ing = item[`strIngredient${i}`]
    const measure = item[`strMeasure${i}`]
    if (ing) ingredients.push(`${measure ? measure.trim() + ' ' : ''}${ing}`)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>
        <div className="modal-grid">
          <img src={item.strDrinkThumb} alt={item.strDrink} className="modal-thumb" />
          <div>
            <h2>{item.strDrink}</h2>
            <p><strong>Category:</strong> {item.strCategory ?? '—'}</p>
            <p><strong>Alcoholic:</strong> {item.strAlcoholic ?? '—'}</p>
            <p><strong>Glass:</strong> {item.strGlass ?? '—'}</p>
            <h3>Ingredients</h3>
            <ul>
              {ingredients.map((ing, idx) => (
                <li key={idx}>{ing}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="modal-instructions">
          <h3>Instructions</h3>
          <p>{item.strInstructions}</p>
        </div>
      </div>
    </div>
  )
}
