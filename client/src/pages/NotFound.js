import React from "react"
import { Link } from "react-router-dom"

function NotFound() {
  return (
    <div className="not-found-page">
      <h2>404 - Página não encontrada</h2>
      <p>Desculpe, a página que você procura não existe.</p>
      <Link to="/">Voltar para a página inicial</Link>
    </div>
  )
}

export default NotFound
