const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json());

// Base de datos en memoria
const db = new sqlite3.Database(':memory:');
db.serialize(() => {
  db.run("CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, email TEXT, password TEXT)");
});

// Ruta de registro (version vulnerable de la actividad 2.13)
app.post('/register', (req, res) => {
  const { username, email, password } = req.body;

  const query = `INSERT INTO users (username, email, password) VALUES ('${username}', '${email}', '${password}')`;

  db.run(query, function (err) {
    if (err) {
      return res.status(500).json({ error: "Error en la base de datos o consulta mal formada." });
    }
    res.status(201).json({ mensaje: "Usuario registrado", userId: this.lastID });
  });
});

app.listen(3000, () => {
  console.log('Servidor ejecutandose en http://localhost:3000');
});
