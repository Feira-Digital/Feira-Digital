const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { run, get } = require("./database")

const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || "seu_segredo_super_seguro_aqui"

// Middleware para autenticação
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]

  if (!token) {
    return res.status(401).json({ error: "Token não fornecido" })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.id
    next()
  } catch (error) {
    return res.status(401).json({ error: "Token inválido ou expirado" })
  }
}

// Registrar novo feirante
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, location } = req.body

    // Validações
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Nome, email e senha são obrigatórios" })
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Senha deve ter no mínimo 6 caracteres" })
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ error: "Senhas não correspondem" })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Email inválido" })
    }

    // Verificar se email já existe
    const existingUser = await get("SELECT id FROM users WHERE email = ?", [email])
    if (existingUser) {
      return res.status(400).json({ error: "Email já cadastrado" })
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10)

    // Inserir usuário
    const result = await run(
      "INSERT INTO users (name, email, password, phone, location) VALUES (?, ?, ?, ?, ?)",
      [name, email, hashedPassword, phone || null, location || null]
    )

    const userId = result.id

    // Gerar token JWT
    const token = jwt.sign({ id: userId, email }, JWT_SECRET, {
      expiresIn: "7d",
    })

    res.status(201).json({
      message: "Usuário criado com sucesso",
      user: {
        id: userId,
        name,
        email,
        phone,
        location,
      },
      token,
    })
  } catch (error) {
    console.error("Erro ao registrar:", error)
    res.status(500).json({ error: "Erro ao registrar usuário" })
  }
})

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    // Validações
    if (!email || !password) {
      return res.status(400).json({ error: "Email e senha são obrigatórios" })
    }

    // Buscar usuário
    const user = await get("SELECT * FROM users WHERE email = ?", [email])
    if (!user) {
      return res.status(401).json({ error: "Email ou senha incorretos" })
    }

    // Verificar senha
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ error: "Email ou senha incorretos" })
    }

    // Gerar token JWT
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "7d",
    })

    res.json({
      message: "Login realizado com sucesso",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
      },
      token,
    })
  } catch (error) {
    console.error("Erro ao fazer login:", error)
    res.status(500).json({ error: "Erro ao fazer login" })
  }
})

// Verificar token e obter dados do usuário
router.get("/verify", authenticate, async (req, res) => {
  try {
    const user = await get(
      "SELECT id, name, email, phone, location FROM users WHERE id = ?",
      [req.userId]
    )
    res.json({ user })
  } catch (error) {
    res.status(500).json({ error: "Erro ao verificar token" })
  }
})

// Rota alternativa /me (para compatibilidade)
router.get("/me", authenticate, async (req, res) => {
  try {
    const user = await get(
      "SELECT id, name, email, phone, location FROM users WHERE id = ?",
      [req.userId]
    )
    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" })
    }
    res.json({ user })
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar usuário" })
  }
})

module.exports = router
module.exports.authenticate = authenticate
