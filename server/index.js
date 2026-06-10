const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;
const dbFile = path.join(__dirname, 'data.sqlite');
const db = new sqlite3.Database(dbFile, err => {
  if (err) {
    console.error('Unable to open SQLite database:', err);
    process.exit(1);
  }
});

app.use(cors());
app.use(express.json());

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL
    )
  `);
});

app.get('/api/notes', (req, res) => {
  db.all('SELECT * FROM notes ORDER BY id DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Unable to read notes.' });
    }
    res.json(rows);
  });
});

app.post('/api/notes', (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required.' });
  }

  db.run(
    'INSERT INTO notes (title, body) VALUES (?, ?)',
    [title, body],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Unable to create note.' });
      }
      res.status(201).json({ id: this.lastID, title, body });
    }
  );
});

app.put('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required.' });
  }

  db.run(
    'UPDATE notes SET title = ?, body = ? WHERE id = ?',
    [title, body, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Unable to update note.' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Note not found.' });
      }
      res.json({ id: Number(id), title, body });
    }
  );
});

app.delete('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM notes WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Unable to delete note.' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }
    res.status(204).send();
  });
});

app.get('/', (req, res) => {
  res.send('Angular Node SQLite API is running.');
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
