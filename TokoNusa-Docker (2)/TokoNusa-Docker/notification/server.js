
const express = require("express");

const app = express();

app.use(express.json());

// Halaman utama
app.get("/", (req, res) => {
  res.send("Layanan Notification TokoNusa aktif!");
});

// Pemeriksaan kesehatan
app.get("/health", (req, res) => {
  res.status(200).json({
    service: "notification",
    status: "sehat"
  });
});

// Mengirim notifikasi
app.post("/notify", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      error: "Pesan notifikasi wajib diisi"
    });
  }

  console.log("Notifikasi TokoNusa:", message);

  res.status(200).json({
    status: "berhasil",
    message: message
  });
});

// Menjalankan server
app.listen(3001, "0.0.0.0", () => {
  console.log("Notification berjalan di port 3001");
});
