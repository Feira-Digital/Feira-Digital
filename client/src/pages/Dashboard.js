import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { productService } from "../api_service"

function Dashboard({ user }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
    image_url: "",
  })
  const navigate = useNavigate()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      if (!token) {
        navigate("/login")
        return
      }

      const myProducts = await productService.getUserProducts()
      setProducts(myProducts.data)
      setError("")
    } catch (err) {
      console.error("Erro:", err)
      setError("Erro ao carregar produtos")
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddProduct = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "",
      category: "",
      image_url: "",
    })
    setEditingId(null)
    setShowForm(true)
  }

  const handleEditProduct = (product) => {
    setFormData({
      name: product.name,
      description: product.description || "",
      price: product.price,
      quantity: product.quantity,
      category: product.category || "",
      image_url: product.image_url || "",
    })
    setEditingId(product.id)
    setShowForm(true)
  }

  const handleSubmitForm = async (e) => {
    e.preventDefault()
    setError("")

    // Validações
    if (!formData.name.trim()) {
      setError("Nome é obrigatório")
      return
    }
    if (!formData.price || formData.price <= 0) {
      setError("Preço válido é obrigatório")
      return
    }
    if (!formData.quantity || formData.quantity < 0) {
      setError("Quantidade válida é obrigatória")
      return
    }

    try {
      if (editingId) {
        await productService.updateProduct(editingId, {
          name: formData.name,
          description: formData.description || null,
          price: parseFloat(formData.price),
          quantity: parseInt(formData.quantity),
          category: formData.category || null,
          image_url: formData.image_url || null,
        })
        setShowForm(false)
        setEditingId(null)
        fetchProducts()
      } else {
        await productService.createProduct({
          name: formData.name,
          description: formData.description || null,
          price: parseFloat(formData.price),
          quantity: parseInt(formData.quantity),
          category: formData.category || null,
          image_url: formData.image_url || null,
        })
        setShowForm(false)
        fetchProducts()
      }
    } catch (err) {
      setError(err.response?.data?.error || "Erro ao salvar produto")
      console.error("Erro:", err)
    }
  }

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar este produto?")) {
      return
    }

    try {
      await productService.deleteProduct(id)
      fetchProducts()
    } catch (err) {
      setError(err.response?.data?.error || "Erro ao deletar produto")
      console.error("Erro:", err)
    }
  }

  return (
    <div className="page-container">
      <div className="container">
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ marginBottom: '10px' }}>📊 Dashboard de Vendedor</h1>
          <p style={{ color: '#7f8c8d', fontSize: '18px' }}>Bem-vindo, {user?.name}!</p>
        </div>

        {error && (
          <div style={{
            backgroundColor: '#fee',
            color: '#c33',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '20px',
            border: '1px solid #fbb'
          }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Meus Produtos ({products.length})</h2>
          <button
            onClick={handleAddProduct}
            className="btn btn-primary"
          >
            ➕ Adicionar Produto
          </button>
        </div>

        {showForm && (
          <div style={{
            backgroundColor: '#f9f9f9',
            padding: '25px',
            borderRadius: '8px',
            marginBottom: '30px',
            border: '1px solid #eee'
          }}>
            <h3 style={{ marginBottom: '20px' }}>
              {editingId ? "Editar Produto" : "Novo Produto"}
            </h3>

            <form onSubmit={handleSubmitForm} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nome *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Nome do produto"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Categoria</label>
                  <input
                    type="text"
                    name="category"
                    placeholder="Ex: Frutas e Vegetais"
                    value={formData.category}
                    onChange={handleFormChange}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Descrição</label>
                <textarea
                  name="description"
                  placeholder="Descrição do produto"
                  value={formData.description}
                  onChange={handleFormChange}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', minHeight: '80px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Preço (R$) *</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="0.00"
                    step="0.01"
                    value={formData.price}
                    onChange={handleFormChange}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Quantidade *</label>
                  <input
                    type="number"
                    name="quantity"
                    placeholder="0"
                    value={formData.quantity}
                    onChange={handleFormChange}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>URL da Imagem</label>
                  <input
                    type="url"
                    name="image_url"
                    placeholder="https://..."
                    value={formData.image_url}
                    onChange={handleFormChange}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {editingId ? "Atualizar" : "Criar"} Produto
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Carregando produtos...</p>
          </div>
        ) : products.length > 0 ? (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
              {products.map((product) => (
                <div key={product.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        marginBottom: '15px'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  )}

                  <h3>{product.name}</h3>

                  {product.category && (
                    <p style={{
                      fontSize: '12px',
                      color: '#fff',
                      backgroundColor: '#2ecc71',
                      display: 'inline-block',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      marginBottom: '10px',
                      width: 'fit-content'
                    }}>
                      {product.category}
                    </p>
                  )}

                  <p style={{ color: '#7f8c8d', fontSize: '14px', minHeight: '40px', flex: 1 }}>
                    {product.description}
                  </p>

                  <div style={{ marginBottom: '15px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                    <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2ecc71', marginBottom: '5px' }}>
                      R$ {parseFloat(product.price).toFixed(2)}
                    </p>
                    <p style={{ fontSize: '13px', color: '#95a5a6' }}>
                      <strong>Quantidade:</strong> {product.quantity} unidades
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="btn"
                      style={{
                        flex: 1,
                        backgroundColor: '#e74c3c',
                        color: '#fff',
                        border: 'none',
                        padding: '10px',
                        borderRadius: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '20px' }}>
              Você ainda não tem produtos cadastrados
            </p>
            <button
              onClick={handleAddProduct}
              className="btn btn-primary"
            >
              Criar Primeiro Produto
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
