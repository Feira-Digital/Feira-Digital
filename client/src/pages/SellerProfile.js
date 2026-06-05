import React, { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

function SellerProfile() {
  // ATENÇÃO: O nome 'id' aqui precisa ser idêntico ao que você colocou no seu arquivo de rotas (ex: path="/vendedor/:id")
  const { id } = useParams()
  const [seller, setSeller] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        setError(null) // Reseta o erro a cada nova tentativa

        // 1. Busca os dados do vendedor
        const sellerRes = await fetch(
          `http://localhost:5000/api/users/${id}/public`,
        )

        if (!sellerRes.ok) {
          throw new Error(`Erro na API do vendedor: Status ${sellerRes.status}`)
        }

        const sellerData = await sellerRes.json()
        setSeller(sellerData)

        // 2. Busca os produtos do vendedor
        const productsRes = await fetch(
          `http://localhost:5000/api/products/seller/${id}`,
        )

        if (!productsRes.ok) {
          throw new Error(
            `Erro na API de produtos: Status ${productsRes.status}`,
          )
        }

        const productsData = await productsRes.json()
        setProducts(productsData)
      } catch (error) {
        console.error("Erro detalhado ao carregar perfil:", error)
        setError(error.message) // Salva o erro para mostrar na tela
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchSellerData()
    } else {
      setLoading(false)
      setError("ID do vendedor não foi identificado na URL.")
    }
  }, [id])

  // Telas de carregamento e erro
  if (loading) return <div>Carregando...</div>

  if (error) return <div>Falha ao carregar: {error}</div>

  if (!seller) return <div>Vendedor não encontrado</div>

  // Renderização principal
  return (
    <div className="seller-profile">
      <h2>{seller.name}</h2>
      <p>Localização: {seller.location}</p>
      <p>Telefone: {seller.phone}</p>

      <h3>Produtos</h3>

      {/* Verifica se o vendedor tem produtos cadastrados antes de tentar listar */}
      {products.length === 0 ? (
        <p>Este vendedor ainda não possui produtos cadastrados.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <h4>{product.name}</h4>
              <p>R$ {Number(product.price).toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SellerProfile
