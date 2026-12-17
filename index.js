const express = require("express");

const app = express();
const PORT = 3000;

// Consigna 4 - Middleware global
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "El Principito", author: "Antoine de Saint-Exupéry" },
];

let nextId = 3;

app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// TODO: Consigna 2 - GET /books/:id

// TODO: Consigna 3 - POST /books

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
