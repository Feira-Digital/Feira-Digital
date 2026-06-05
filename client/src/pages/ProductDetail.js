import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productService } from '../api_service';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productService.getProductById(id);
      setProduct(response.data);
      setError(null);
    } catch (err) {
      console.error('Erro ao buscar produto:', err);
      setError('Produto não encontrado');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= product.quantity) {
      setQuantity(value);
    }
  };

  const handleContact = () => {
    if (product.seller_phone) {
      // Abrir WhatsApp
      const message = `Olá! Gostaria de comprar ${quantity} unidade(s) de ${product.name}`;
      const whatsappUrl = `https://wa.me/55${product.seller_phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="page-container">
        <div className="container">
          <div className="alert alert-error">{error}</div>
          <button className="btn btn-outline" onClick={() => navigate('/products')}>
            ← Voltar para Produtos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="container">
        <button className="btn btn-outline" onClick={() => navigate('/products')} style={{ marginBottom: '30px' }}>
          ← Voltar para Produtos
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          {/* Imagem do Produto */}
          <div>
            {product.image_url ? (
              <img 
                src={product.image_url} 
                alt={product.name}
                style={{ 
                  width: '100%', 
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                }}
              />
            ) : (
              <div style={{
                width: '100%',
                height: '400px',
                backgroundColor: '#ecf0f1',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '100px'
              }}>
                🥬
              </div>
            )}
          </div>

          {/* Informações do Produto */}
          <div>
            <h1 style={{ marginBottom: '20px', fontSize: '36px' }}>{product.name}</h1>

            {product.category && (
              <p style={{ 
                fontSize: '14px', 
                color: '#fff',
                backgroundColor: '#2ecc71',
                display: 'inline-block',
                padding: '6px 12px',
                borderRadius: '4px',
                marginBottom: '20px'
              }}>
                {product.category}
              </p>
            )}

            <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '30px', lineHeight: '1.8' }}>
              {product.description}
            </p>

            {/* Preço */}
            <div style={{ 
              backgroundColor: '#f0fdf4',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px',
              borderLeft: '4px solid #2ecc71'
            }}>
              <p style={{ color: '#7f8c8d', marginBottom: '10px' }}>Preço por unidade</p>
              <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#2ecc71' }}>
                R$ {product.price.toFixed(2)}
              </p>
              <p style={{ color: '#7f8c8d', marginTop: '10px' }}>
                {product.quantity > 0 
                  ? `${product.quantity} unidade(s) disponível(is)`
                  : 'Fora de estoque'
                }
              </p>
            </div>

            {/* Seleção de Quantidade */}
            {product.quantity > 0 && (
              <div className="form-group">
                <label htmlFor="quantity">Quantidade:</label>
                <select 
                  id="quantity"
                  value={quantity} 
                  onChange={handleQuantityChange}
                  style={{ padding: '12px', fontSize: '16px' }}
                >
                  {Array.from({ length: product.quantity }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Informações do Vendedor */}
            <div style={{ 
              backgroundColor: '#f5f5f5',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '30px'
            }}>
              <h3 style={{ marginBottom: '15px' }}>📍 Vendedor</h3>
              <p style={{ marginBottom: '8px' }}>
                <strong>{product.seller_name}</strong>
              </p>
              <p style={{ color: '#7f8c8d', marginBottom: '8px' }}>
                Local: {product.seller_location || 'Não informado'}
              </p>
              <Link 
                to={`/seller/${product.user_id}`}
                className="btn btn-secondary"
                style={{ marginTop: '15px' }}
              >
                Ver Outros Produtos do Vendedor
              </Link>
            </div>

            {/* Botão de Contato */}
            {product.quantity > 0 && (
              <button 
                className="btn btn-primary"
                onClick={handleContact}
                style={{ width: '100%', padding: '15px', fontSize: '16px' }}
              >
                💬 Entrar em Contato via WhatsApp
              </button>
            )}

            {product.quantity === 0 && (
              <div className="alert alert-info">
                Este produto está fora de estoque no momento.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
