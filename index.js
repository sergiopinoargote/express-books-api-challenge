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

// Consigna 1 - GET /books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// 1. convierte req.params.id a numero com number()

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id); // aquí se declara id

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID inválido" });
  }

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.status(200).json(book);
});


// consigna 3 POST /books
app.post("/books", (req, res) => {
  const { title, author } = req.body ?? {};

  if (
    typeof title !== "string" || title.trim() === "" ||
    typeof author !== "string" || author.trim() === ""
  ) {
    return res.status(400).json({ error: "title y author son obligatorios" });
  }

  const newBook = { id: nextId, title, author };
  books.push(newBook); // lo agrega al array
  nextId++; // el proximo libro tendra otro ID

  res.status(201).json(newBook);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
