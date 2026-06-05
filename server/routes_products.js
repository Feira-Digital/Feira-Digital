const express = require("express")
const { run, get, all } = require("./database")
const { authenticate } = require("./routes_auth")

const router = express.Router()

// Listar todos os produtos disponíveis
router.get("/", async (req, res) => {
  try {
    const products = await all(
      `SELECT p.*, u.name as seller_name, u.location as seller_location
       FROM products p
       JOIN users u ON p.user_id = u.id
       WHERE p.available = 1
       ORDER BY p.created_at DESC`
    )
    res.json(products)
  } catch (error) {
    console.error("Erro ao listar produtos:", error)
    res.status(500).json({ error: "Erro ao listar produtos" })
  }
})

// Listar produtos do usuário autenticado (ESPECÍFICO - antes de genérico)
router.get("/user/my-products", authenticate, async (req, res) => {
  try {
    const products = await all(
      `SELECT * FROM products WHERE user_id = ? ORDER BY created_at DESC`,
      [req.userId]
    )
    res.json(products)
  } catch (error) {
    console.error("Erro ao listar meus produtos:", error)
    res.status(500).json({ error: "Erro ao listar produtos" })
  }
})

// Buscar produtos (search) - ANTES de /:id
router.get("/search/:query", async (req, res) => {
  try {
    const { query } = req.params
    const searchTerm = `%${query}%`
    const products = await all(
      `SELECT p.*, u.name as seller_name, u.location as seller_location
       FROM products p
       JOIN users u ON p.user_id = u.id
       WHERE (p.name LIKE ? OR p.description LIKE ?) AND p.available = 1
       ORDER BY p.created_at DESC`,
      [searchTerm, searchTerm]
    )
    res.json(products)
  } catch (error) {
    console.error("Erro ao buscar produtos:", error)
    res.status(500).json({ error: "Erro ao buscar produtos" })
  }
})

// Buscar produtos por categoria - ANTES de /:id
router.get("/category/:category", async (req, res) => {
  try {
    const { category } = req.params
    const products = await all(
      `SELECT p.*, u.name as seller_name, u.location as seller_location
       FROM products p
       JOIN users u ON p.user_id = u.id
       WHERE p.category = ? AND p.available = 1
       ORDER BY p.created_at DESC`,
      [category]
    )
    res.json(products)
  } catch (error) {
    console.error("Erro ao buscar produtos por categoria:", error)
    res.status(500).json({ error: "Erro ao buscar produtos" })
  }
})

// Listar produtos de um vendedor específico - ANTES de /:id
router.get("/seller/:seller_id", async (req, res) => {
  try {
    const { seller_id } = req.params
    const products = await all(
      `SELECT * FROM products WHERE user_id = ? AND available = 1 ORDER BY created_at DESC`,
      [seller_id]
    )
    res.json(products)
  } catch (error) {
    console.error("Erro ao listar produtos do vendedor:", error)
    res.status(500).json({ error: "Erro ao listar produtos" })
  }
})

// Criar novo produto (requer autenticação)
router.post("/", authenticate, async (req, res) => {
  try {
    const { name, description, price, quantity, category, image_url } = req.body
    const user_id = req.userId

    // Validações
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ error: "Nome é obrigatório" })
    }

    if (price === undefined || price === null || price < 0) {
      return res.status(400).json({ error: "Preço válido é obrigatório" })
    }

    if (quantity === undefined || quantity === null || quantity < 0) {
      return res.status(400).json({ error: "Quantidade válida é obrigatória" })
    }

    const result = await run(
      `INSERT INTO products (user_id, name, description, price, quantity, category, image_url, available)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [
        user_id,
        name.trim(),
        description || null,
        parseFloat(price),
        parseInt(quantity),
        category || null,
        image_url || null,
      ]
    )

    res.status(201).json({
      message: "Produto criado com sucesso",
      product: {
        id: result.id,
        user_id,
        name,
        description,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        category,
        image_url,
        available: 1,
      },
    })
  } catch (error) {
    console.error("Erro ao criar produto:", error)
    res.status(500).json({ error: "Erro ao criar produto" })
  }
})

// Atualizar produto (requer autenticação)
router.put("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params
    const { name, description, price, quantity, category, available } = req.body
    const user_id = req.userId

    // Verificar se o produto pertence ao usuário
    const product = await get("SELECT user_id FROM products WHERE id = ?", [id])
    if (!product) {
      return res.status(404).json({ error: "Produto não encontrado" })
    }

    if (product.user_id !== user_id) {
      return res.status(403).json({ error: "Você não tem permissão para atualizar este produto" })
    }

    // Construir query de atualização dinâmica com validações
    const updates = []
    const values = []

    if (name !== undefined) {
      if (!name || name.trim().length === 0) {
        return res.status(400).json({ error: "Nome não pode estar vazio" })
      }
      updates.push("name = ?")
      values.push(name.trim())
    }

    if (description !== undefined) {
      updates.push("description = ?")
      values.push(description || null)
    }

    if (price !== undefined) {
      if (price < 0) {
        return res.status(400).json({ error: "Preço não pode ser negativo" })
      }
      updates.push("price = ?")
      values.push(parseFloat(price))
    }

    if (quantity !== undefined) {
      if (quantity < 0) {
        return res.status(400).json({ error: "Quantidade não pode ser negativa" })
      }
      updates.push("quantity = ?")
      values.push(parseInt(quantity))
    }

    if (category !== undefined) {
      updates.push("category = ?")
      values.push(category || null)
    }

    if (available !== undefined) {
      updates.push("available = ?")
      values.push(available ? 1 : 0)
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: "Nenhum campo para atualizar" })
    }

    values.push(id)

    await run(`UPDATE products SET ${updates.join(", ")} WHERE id = ?`, values)

    res.json({ message: "Produto atualizado com sucesso" })
  } catch (error) {
    console.error("Erro ao atualizar produto:", error)
    res.status(500).json({ error: "Erro ao atualizar produto" })
  }
})

// Deletar produto (requer autenticação)
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params
    const user_id = req.userId

    // Verificar se o produto pertence ao usuário
    const product = await get("SELECT user_id FROM products WHERE id = ?", [id])
    if (!product) {
      return res.status(404).json({ error: "Produto não encontrado" })
    }

    if (product.user_id !== user_id) {
      return res.status(403).json({ error: "Você não tem permissão para deletar este produto" })
    }

    await run("DELETE FROM products WHERE id = ?", [id])

    res.json({ message: "Produto deletado com sucesso" })
  } catch (error) {
    console.error("Erro ao deletar produto:", error)
    res.status(500).json({ error: "Erro ao deletar produto" })
  }
})

// Buscar produto por ID (SEMPRE POR ÚLTIMO - rota genérica)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params
    const product = await get(
      `SELECT p.*, u.name as seller_name, u.phone as seller_phone, u.location as seller_location
       FROM products p
       JOIN users u ON p.user_id = u.id
       WHERE p.id = ?`,
      [id]
    )

    if (!product) {
      return res.status(404).json({ error: "Produto não encontrado" })
    }

    res.json(product)
  } catch (error) {
    console.error("Erro ao buscar produto:", error)
    res.status(500).json({ error: "Erro ao buscar produto" })
  }
})

module.exports = router
