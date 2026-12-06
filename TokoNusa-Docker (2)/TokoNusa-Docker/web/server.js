
const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.json());

// Koneksi database
const db = new Pool({
  host: process.env.DB_HOST,
  port: 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD
});

// Halaman utama
app.get("/", (req, res) => {
  res.send("Selamat datang di aplikasi TokoNusa!");
});

// Pemeriksaan kesehatan
app.get("/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.status(200).json({
      status: "sehat",
      database: "terhubung"
    });
  } catch (error) {
    res.status(503).json({
      status: "tidak sehat"
    });
  }
});

// Menampilkan produk
app.get("/products", async (req, res) => {
  const result = await db.query(
    "SELECT * FROM products ORDER BY id"
  );
  res.json(result.rows);
});

// Menambahkan pesanan
app.post("/orders", async (req, res) => {
  const { product_name } = req.body;

  if (!product_name) {
    return res.status(400).json({
      message: "Nama produk wajib diisi"
    });
  }

  const result = await db.query(
    "INSERT INTO orders (product_name) VALUES ($1) RETURNING *",
    [product_name]
  );

  res.status(201).json(result.rows[0]);
});

// Menjalankan server
app.listen(3000, "0.0.0.0", () => {
  console.log("TokoNusa berjalan di port 3000");
});
