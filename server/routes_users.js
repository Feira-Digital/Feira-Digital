const express = require("express")
const { run, get, all } = require("./database")
const { authenticate } = require("./routes_auth")

const router = express.Router()

// Obter perfil do usuário autenticado
router.get("/profile", authenticate, async (req, res) => {
  try {
    const user = await get(
      "SELECT id, name, email, phone, location, created_at FROM users WHERE id = ?",
      [req.userId],
    )

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" })
    }

    res.json(user)
  } catch (error) {
    console.error("Erro ao obter perfil:", error)
    res.status(500).json({ error: "Erro ao obter perfil" })
  }
})

// Atualizar perfil do usuário
router.put("/profile", authenticate, async (req, res) => {
  try {
    const { name, phone, location } = req.body
    const user_id = req.userId

    const updates = []
    const values = []

    if (name !== undefined) {
      updates.push("name = ?")
      values.push(name)
    }
    if (phone !== undefined) {
      updates.push("phone = ?")
      values.push(phone)
    }
    if (location !== undefined) {
      updates.push("location = ?")
      values.push(location)
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: "Nenhum campo para atualizar" })
    }

    values.push(user_id)

    await run(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`, values)

    const updatedUser = await get(
      "SELECT id, name, email, phone, location FROM users WHERE id = ?",
      [user_id],
    )

    res.json({
      message: "Perfil atualizado com sucesso",
      user: updatedUser,
    })
  } catch (error) {
    console.error("Erro ao atualizar perfil:", error)
    res.status(500).json({ error: "Erro ao atualizar perfil" })
  }
})

// Obter informações públicas de um vendedor
router.get("/:id/public", async (req, res) => {
  try {
    const { id } = req.params
    const user = await get(
      "SELECT id, name, phone, location, created_at FROM users WHERE id = ?",
      [id],
    )

    if (!user) {
      return res.status(404).json({ error: "Vendedor não encontrado" })
    }

    res.json(user)
  } catch (error) {
    console.error("Erro ao obter informações do vendedor:", error)
    res.status(500).json({ error: "Erro ao obter informações" })
  }
})

// Listar todos os vendedores (para descoberta)
router.get("/", async (req, res) => {
  try {
    const users = await all("SELECT id, name, location, created_at FROM users")
    res.json(users)
  } catch (error) {
    console.error("Erro ao listar vendedores:", error)
    res.status(500).json({ error: "Erro ao listar vendedores" })
  }
})

module.exports = router
