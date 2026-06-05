import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Navbar({ user, onLogout }) {
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    onLogout()
    navigate("/")
  }

  return (
    <nav
      className="navbar"
      style={{
        backgroundColor: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <div
        className="navbar-container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "70px",
        }}
      >
        <Link
          to="/"
          className="navbar-logo"
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#2ecc71",
            textDecoration: "none",
          }}
        >
          🌱 Feira Digital
        </Link>

        <ul
          className="navbar-menu"
          style={{
            display: "flex",
            gap: "30px",
            listStyle: "none",
            margin: 0,
            padding: 0,
            alignItems: "center",
          }}
        >
          <li>
            <Link
              to="/products"
              style={{
                textDecoration: "none",
                color: "#333",
                fontWeight: "500",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#2ecc71")}
              onMouseLeave={(e) => (e.target.style.color = "#333")}
            >
              Produtos
            </Link>
          </li>

          {user ? (
            <>
              <li style={{ color: "#95a5a6", fontSize: "14px" }}>
                👤 {user.name}
              </li>
              <li>
                <Link
                  to="/dashboard"
                  style={{
                    textDecoration: "none",
                    color: "#2ecc71",
                    fontWeight: "600",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#27ae60")}
                  onMouseLeave={(e) => (e.target.style.color = "#2ecc71")}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    backgroundColor: "#e74c3c",
                    color: "#fff",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "600",
                    transition: "background-color 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = "#c0392b")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#e74c3c")
                  }
                >
                  Sair
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  style={{
                    textDecoration: "none",
                    color: "#333",
                    fontWeight: "500",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#2ecc71")}
                  onMouseLeave={(e) => (e.target.style.color = "#333")}
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="btn btn-primary"
                  style={{
                    padding: "10px 20px",
                    textDecoration: "none",
                    display: "inline-block",
                  }}
                >
                  Cadastrar
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
