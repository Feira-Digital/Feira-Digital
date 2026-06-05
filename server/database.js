const sqlite3 = require("sqlite3").verbose()
const path = require("path")

const dbPath = path.resolve(__dirname, "database.db")
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erro ao conectar ao banco de dados:", err.message)
  } else {
    console.log("Conectado ao banco de dados SQLite")
  }
})

// Executar SQL com Promise
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) {
        reject(err)
      } else {
        resolve({ id: this.lastID, changes: this.changes })
      }
    })
  })
}

// Obter um registro
function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err)
      } else {
        resolve(row)
      }
    })
  })
}

// Obter todos os registros
function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err)
      } else {
        resolve(rows || [])
      }
    })
  })
}

// Inicializar tabelas
function initialize() {
  // Tabela de usuários (feirantes)
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone TEXT,
      location TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Tabela de produtos
  db.run(
    `
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      quantity INTEGER NOT NULL,
      category TEXT,
      image_url TEXT,
      available BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `,
    [],
    async () => {
      // Após criar as tabelas, popula dados iniciais
      await seedData()
    },
  )

  // Tabela de pedidos
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      seller_id INTEGER NOT NULL,
      status TEXT DEFAULT 'pendente',
      delivery_type TEXT,
      contact_info TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (seller_id) REFERENCES users(id)
    )
  `)

  // Tabela de itens do pedido
  db.run(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `)

  console.log("Tabelas do banco de dados inicializadas")
}

// Função para popular o banco com dados iniciais
async function seedData() {
  const bcrypt = require("bcryptjs")

  try {
    // Verificar se já há dados
    const userCount = await get("SELECT COUNT(*) as count FROM users")
    if (userCount && userCount.count > 0) {
      console.log("Dados já foram populados")
      return
    }

    const hashedPassword = await bcrypt.hash("senha123", 10)

    // Criar vendedores
    const sellers = [
      {
        name: "João Produtor",
        email: "joao@feira.com",
        password: hashedPassword,
        phone: "11999999999",
        location: "São Paulo",
      },
      {
        name: "Maria Orgânica",
        email: "maria@feira.com",
        password: hashedPassword,
        phone: "11988888888",
        location: "Sorocaba",
      },
      {
        name: "Pedro Horticultura",
        email: "pedro@feira.com",
        password: hashedPassword,
        phone: "11977777777",
        location: "Campinas",
      },
    ]

    const sellerIds = []
    for (const seller of sellers) {
      const result = await run(
        "INSERT INTO users (name, email, password, phone, location) VALUES (?, ?, ?, ?, ?)",
        [
          seller.name,
          seller.email,
          seller.password,
          seller.phone,
          seller.location,
        ],
      )
      sellerIds.push(result.id)
    }

    // Produtos para o primeiro vendedor
    const products1 = [
      {
        name: "Tomate Cereja",
        description: "Tomates vermelhos frescos e saborosos",
        price: 8.5,
        quantity: 50,
        category: "Frutas e Vegetais",
        image_url:
          "https://images.unsplash.com/photo-1592924357228-91a4daadcccf?w=400&h=300&fit=crop",
      },
      {
        name: "Alface Crespa",
        description: "Alface fresca colhida hoje",
        price: 5.0,
        quantity: 100,
        category: "Folhagens",
        image_url:
          "https://images.unsplash.com/photo-1556080148-677f82f65b4f?w=400&h=300&fit=crop",
      },
      {
        name: "Cenoura Orgânica",
        description: "Cenoura fresca e crunchante",
        price: 6.5,
        quantity: 80,
        category: "Frutas e Vegetais",
        image_url:
          "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop",
      },
    ]

    // Produtos para o segundo vendedor
    const products2 = [
      {
        name: "Alface Americana",
        description: "Alface americana hidropônica",
        price: 7.0,
        quantity: 60,
        category: "Folhagens",
        image_url:
          "https://images.unsplash.com/photo-1511621776919-a69613ba629d?w=400&h=300&fit=crop",
      },
      {
        name: "Pimentão Vermelho",
        description: "Pimentões vermelhos frescos",
        price: 12.0,
        quantity: 40,
        category: "Frutas e Vegetais",
        image_url:
          "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=300&fit=crop",
      },
      {
        name: "Brócolis",
        description: "Brócolis verde fresco",
        price: 9.5,
        quantity: 45,
        category: "Frutas e Vegetais",
        image_url:
          "https://images.unsplash.com/photo-1570921866485-da540fda603d?w=400&h=300&fit=crop",
      },
    ]

    // Produtos para o terceiro vendedor
    const products3 = [
      {
        name: "Morango",
        description: "Morangos vermelhinhos e doces",
        price: 15.0,
        quantity: 35,
        category: "Frutas e Vegetais",
        image_url:
          "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=400&h=300&fit=crop",
      },
      {
        name: "Abóbora",
        description: "Abóbora fresca para receitas",
        price: 10.0,
        quantity: 30,
        category: "Frutas e Vegetais",
        image_url:
          "https://images.unsplash.com/photo-1599599810694-b5ac4dd64761?w=400&h=300&fit=crop",
      },
      {
        name: "Couve",
        description: "Couve fresca e crocante",
        price: 4.5,
        quantity: 120,
        category: "Folhagens",
        image_url:
          "https://images.unsplash.com/photo-1598079990277-1d632b4f7930?w=400&h=300&fit=crop",
      },
    ]

    const allProducts = [
      ...products1.map((p) => ({ ...p, user_id: sellerIds[0] })),
      ...products2.map((p) => ({ ...p, user_id: sellerIds[1] })),
      ...products3.map((p) => ({ ...p, user_id: sellerIds[2] })),
    ]

    for (const product of allProducts) {
      await run(
        "INSERT INTO products (user_id, name, description, price, quantity, category, image_url, available) VALUES (?, ?, ?, ?, ?, ?, ?, 1)",
        [
          product.user_id,
          product.name,
          product.description,
          product.price,
          product.quantity,
          product.category,
          product.image_url,
        ],
      )
    }

    console.log("Dados iniciais populados com sucesso!")
  } catch (error) {
    console.error("Erro ao popular dados iniciais:", error)
  }
}

module.exports = {
  db,
  run,
  get,
  all,
  initialize,
}
