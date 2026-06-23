// Shelfie front-end

function load() {
  var status = document.getElementById('filter').value;
  var search = document.getElementById('searchBox').value;

  var url = '/api/books?status=' + status + '&search=' + search;

  fetch(url)
    .then(r => r.json())
    .then(books => {
      var list = document.getElementById('bookList');
      list.innerHTML = '';

      for (var i = 0; i < books.length; i++) {
        var book = books[i];

        var li = document.createElement('li');
        li.innerHTML =
          '<div class="book-info">' +
            '<span class="title">' + book.title + '</span>' +
            '<span class="badge">' + book.status + '</span>' +
            '<div class="author">' + book.author + '</div>' +
          '</div>';

        var btn = document.createElement('button');
        btn.className = 'del';
        btn.textContent = 'Delete';
        btn.onclick = function () {
          deleteBook(book.id);
        };

        li.appendChild(btn);
        list.appendChild(li);
      }

      // update the little stats line
      var readCount = 0;
      for (var j = 0; j < books.length; j++) {
        if (books[j].status == 'Read') {
          readCount++;
        }
      }
      document.getElementById('stats').textContent =
        books.length + ' books · ' + readCount + ' read';
    });
}

function addBook() {
  var title = document.getElementById('title').value;
  var author = document.getElementById('author').value;
  var status = document.getElementById('status').value;

  fetch('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title, author: author, status: status })
  })
    .then(r => r.json())
    .then(d => {
      console.log('saved', d);
      document.getElementById('title').value = '';
      document.getElementById('author').value = '';
      load();
    });
}

function deleteBook(id) {
  fetch('/api/books/' + id, { method: 'DELETE' })
    .then(r => r.json())
    .then(d => {
      load();
    });
}

document.getElementById('addBtn').onclick = addBook;
document.getElementById('filter').onchange = load;
document.getElementById('searchBox').onkeyup = load;

load();
