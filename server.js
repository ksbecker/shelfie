const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const DATA_FILE = path.join(__dirname, 'data.json');

// Seed the data file on first run so the app has something to show.
const SEED = {
  books: [
    { id: 1, title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', status: 'read' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin', status: 'reading' },
    { id: 3, title: 'The Mythical Man-Month', author: 'Fred Brooks', status: 'to-read' }
  ]
};

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(SEED, null, 2));
}

function readData() {
  var raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeData(d) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2));
}

// GET all books, optionally filtered by ?status= and ?search=
app.get('/api/books', (req, res) => {
  var data = readData();
  var arr = data.books;

  var status = req.query.status;
  if (status) {
    arr = arr.filter(b => b.status === status);
  }

  var search = req.query.search;
  if (search) {
    arr = arr.filter(b => b.title.includes(search) || b.author.includes(search));
  }

  res.json(arr);
});

// POST a new book
app.post('/api/books', (req, res) => {
  var data = readData();

  var newBook = req.body;
  newBook.id = data.books.length + 1;

  data.books.push(newBook);
  writeData(data);

  console.log('added book', newBook);
  res.json(newBook);
});

// DELETE a book by id
app.delete('/api/books/:id', (req, res) => {
  var data = readData();
  var id = req.params.id;

  data.books = data.books.filter(b => b.id != id);
  writeData(data);

  res.json({ ok: true });
});

// TODO: there is currently no way to edit a book once it has been added.

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Shelfie running on http://localhost:' + PORT);
});
