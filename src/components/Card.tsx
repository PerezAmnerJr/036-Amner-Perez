import React from 'react'

type Props = {
  id: string
  name: string
  thumb: string
  description?: string
  onClick: (id: string) => void
}

export default function Card({ id, name, thumb, description, onClick }: Props) {
  return (
    <div className="drink-card" onClick={() => onClick(id)} role="button" tabIndex={0}>
      <img src={thumb} alt={name} className="drink-thumb" />
      <div className="drink-body">
        <h3 className="drink-title">{name}</h3>
        <p className="drink-desc">{description ?? 'Ver detalles'}</p>
      </div>
    </div>
  )
}
