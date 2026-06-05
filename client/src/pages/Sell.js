import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Sell() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
    image_url: "",
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5002/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert("Produto criado com sucesso!")
        navigate("/my-products")
      } else {
        alert("Erro ao criar produto")
      }
    } catch (error) {
      console.error("Erro:", error)
      alert("Erro ao criar produto")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="sell-page">
      <h1>Vender Produto</h1>
      <form onSubmit={handleSubmit} className="sell-form">
        <input
          type="text"
          name="name"
          placeholder="Nome do produto"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Descrição"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Preço"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantidade"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Categoria"
          value={formData.category}
          onChange={handleChange}
        />
        <input
          type="url"
          name="image_url"
          placeholder="URL da imagem"
          value={formData.image_url}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Criando..." : "Criar Produto"}
        </button>
      </form>
    </div>
  )
}
