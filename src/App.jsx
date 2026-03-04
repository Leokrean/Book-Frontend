import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const templateBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', image: 'https://via.placeholder.com/200x300?text=Book+1' },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', image: 'https://via.placeholder.com/200x300?text=Book+2' },
    { id: 3, title: '1984', author: 'George Orwell', image: 'https://via.placeholder.com/200x300?text=Book+3' },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', image: 'https://via.placeholder.com/200x300?text=Book+4' },
    { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', image: 'https://via.placeholder.com/200x300?text=Book+5' },
    { id: 6, title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', image: 'https://via.placeholder.com/200x300?text=Book+6' },
    { id: 7, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', image: 'https://via.placeholder.com/200x300?text=Book+7' },
    { id: 8, title: 'The Hobbit', author: 'J.R.R. Tolkien', image: 'https://via.placeholder.com/200x300?text=Book+8' },
    { id: 9, title: 'Dune', author: 'Frank Herbert', image: 'https://via.placeholder.com/200x300?text=Book+9' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://friendly-bassoon-97j59rw99jww3vpv-5000.app.github.dev/books');

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        setData(result.books);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const booksToDisplay = data.length > 0 ? data : templateBooks;
  const title = data.length > 0 ? 'รายชื่อหนังสือในร้าน' : 'Book Library';
  const authorPrefix = data.length > 0 ? 'เขียนโดย' : 'by';

  if (loading) return <div className="loading">กำลังโหลดข้อมูล...</div>;

  return (
    <div className="App">
      <nav className="navbar">
        <div className="navbar-container">
          <h2 className="navbar-logo">📚 Book Store</h2>
          <ul className="nav-menu">
            <li className="nav-item"><a href="#" className="nav-link">หน้าแรก</a></li>
            <li className="nav-item"><a href="#" className="nav-link">หนังสือ</a></li>
            <li className="nav-item"><a href="#" className="nav-link">ผู้เขียน</a></li>
            <li className="nav-item"><a href="#" className="nav-link">ติดต่อ</a></li>
          </ul>
        </div>
      </nav>
      <div className="container">
        <h1 className="title">{title}</h1>
        {error && <div className="error">เกิดข้อผิดพลาด: {error}</div>}
        <div className="book-grid">
          {booksToDisplay.map(book => (
            <div key={book.id} className="book-card">
              <img src={book.image || 'https://via.placeholder.com/200x300?text=No+Image'} alt={book.title} className="book-image" />
              <h3 className="book-title">{book.title}</h3>
              <p className="book-author">{authorPrefix} {book.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
