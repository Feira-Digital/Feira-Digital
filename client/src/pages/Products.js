import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../api_service';

function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      setProducts(response.data);
      
      // Extrair categorias únicas
      const uniqueCategories = [...new Set(response.data.map(p => p.category).filter(Boolean))];
      setCategories(uniqueCategories);
      
      setError(null);
    } catch (err) {
      console.error('Erro ao buscar produtos:', err);
      setError('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    // Filtrar por busca
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filtrar por categoria
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  return (
    <div className="page-container">
      <div className="container">
        <h1 style={{ marginBottom: '30px' }}>🛒 Produtos Disponíveis</h1>

        {/* Barra de Pesquisa */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            style={{ minWidth: '200px' }}
          >
            <option value="">Todas as Categorias</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Carregando produtos...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div>
            <p style={{ marginBottom: '20px', color: '#7f8c8d' }}>
              Mostrando {filteredProducts.length} produto(s)
            </p>
            
            <div className="grid grid-3">
              {filteredProducts.map((product) => (
                <div key={product.id} className="card">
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
                      marginBottom: '10px'
                    }}>
                      {product.category}
                    </p>
                  )}
                  
                  <p style={{ color: '#7f8c8d', fontSize: '14px', minHeight: '40px' }}>
                    {product.description}
                  </p>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#2ecc71' }}>
                      R$ {product.price.toFixed(2)}
                    </p>
                    <p style={{ fontSize: '12px', color: '#95a5a6' }}>
                      <strong>Vendedor:</strong> {product.seller_name}
                    </p>
                    <p style={{ fontSize: '12px', color: '#95a5a6' }}>
                      <strong>Local:</strong> {product.seller_location || 'Não informado'}
                    </p>
                  </div>

                  <div className="card-footer">
                    <Link 
                      to={`/products/${product.id}`} 
                      className="btn btn-primary"
                      style={{ flex: 1, textAlign: 'center' }}
                    >
                      Ver Detalhes
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ fontSize: '18px', color: '#7f8c8d' }}>
              Nenhum produto encontrado
            </p>
            <button 
              className="btn btn-outline"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
              }}
              style={{ marginTop: '20px' }}
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
