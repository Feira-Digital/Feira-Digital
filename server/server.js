const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 5001

// Middleware
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Importar banco de dados
const db = require("./database")

// Importar rotas
const authRoutes = require("./routes_auth")
const productRoutes = require("./routes_products")
const userRoutes = require("./routes_users")

// Inicializar banco de dados
db.initialize()

// Rotas
app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/users", userRoutes)

// Rota de teste
app.get("/api", (req, res) => {
  res.json({ message: "Bem-vindo à API da Feira Digital: Direto da Terra" })
})

// Erro 404
app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada" })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})

module.exports = app
