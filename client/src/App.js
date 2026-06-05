import React, { useState, useEffect } from "react"
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom"
import "./styles.css"

// Componentes de páginas
import Home from "./pages/Home"
import Products from "./pages/Products"
import ProductDetail from "./pages/ProductDetail"
import Sell from "./pages/Sell"
import SellerProfile from "./pages/SellerProfile"
import Profile from "./pages/Profile"
import Dashboard from "./pages/Dashboard"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Login from "./pages/Login"
import Register from "./pages/Register"
import MyProducts from "./pages/MyProducts"
import NotFound from "./pages/NotFound"

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      fetch("http://localhost:5000/api/auth/verify", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.user) {
            setUser(data.user)
          } else {
            localStorage.removeItem("token")
          }
        })
        .catch((err) => {
          console.error("Erro ao verificar autenticação:", err)
          localStorage.removeItem("token")
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("token")
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    )
  }

  return (
    <Router>
      <div className="app">
        <Navbar user={user} onLogout={handleLogout} />

        <main>
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/products" element={<Products />} />
            <Route
              path="/products/:id"
              element={<ProductDetail user={user} />}
            />
            <Route path="/seller/:id" element={<SellerProfile />} />
            <Route
              path="/login"
              element={user ? <Navigate to="/" /> : <Login setUser={setUser} />}
            />
            <Route
              path="/register"
              element={
                user ? <Navigate to="/" /> : <Register setUser={setUser} />
              }
            />
            <Route
              path="/profile"
              element={
                user ? <Profile user={user} /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/dashboard"
              element={
                user ? <Dashboard user={user} /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/sell"
              element={user ? <Sell /> : <Navigate to="/login" />}
            />
            <Route
              path="/my-products"
              element={
                user ? <MyProducts user={user} /> : <Navigate to="/login" />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
