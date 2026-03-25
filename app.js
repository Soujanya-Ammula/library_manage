const { useState, useEffect } = React;

const LibraryManagement = () => {
    const [books, setBooks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        isbn: '',
        description: '',
        status: 'available',
        category: 'technical'
    });

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = () => {
        const storedBooks = localStorage.getItem('libraryBooks');
        if (storedBooks) {
            setBooks(JSON.parse(storedBooks));
        } else {
            const sampleBooks = [
                {
                    id: 1,
                    title: 'Python programming',
                    author: 'john doe',
                    isbn: '978-0-7432-7356-5',
                    description: 'Basics of the python.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 2,
                    title: 'To Kill a Mockingbird',
                    author: 'Harper Lee',
                    isbn: '978-0-06-112008-4',
                    description: 'A gripping tale of racial injustice and childhood innocence.',
                    status: 'borrowed',
                    category: 'classics'
                },
                {
                    id: 3,
                    title: '1984',
                    author: 'George Orwell',
                    isbn: '978-0-452-28423-4',
                    description: 'A dystopian social science fiction novel.',
                    status: 'available',
                    category: 'classics'
                },
                {
                    id: 4,
                    title: 'Pride and Prejudice',
                    author: 'Jane Austen',
                    isbn: '978-0-14-143951-8',
                    description: 'A romantic novel of manners written by Jane Austen.',
                    status: 'available',
                    category: 'classics'
                },
                {
                    id: 5,
                    title: 'The Catcher in the Rye',
                    author: 'J.D. Salinger',
                    isbn: '978-0-316-76948-0',
                    description: 'A story about teenage rebellion and angst.',
                    status: 'borrowed',
                    category: 'classics'
                },
                {
                    id: 6,
                    title: 'Brave New World',
                    author: 'Aldous Huxley',
                    isbn: '978-0-06-085052-4',
                    description: 'A dystopian novel set in a futuristic World State.',
                    status: 'available',
                    category: 'classics'
                },
                {
                    id: 7,
                    title: 'The Lord of the Rings',
                    author: 'J.R.R. Tolkien',
                    isbn: '978-0-544-00341-5',
                    description: 'An epic high-fantasy novel.',
                    status: 'borrowed',
                    category: 'fiction'
                },
                {
                    id: 8,
                    title: 'Harry Potter and the Sorcerer\'s Stone',
                    author: 'J.K. Rowling',
                    isbn: '978-0-439-70818-8',
                    description: 'The first book in the magical Harry Potter series.',
                    status: 'available',
                    category: 'fiction'
                },
                {
                    id: 9,
                    title: 'The Hobbit',
                    author: 'J.R.R. Tolkien',
                    isbn: '978-0-547-92822-7',
                    description: 'A fantasy novel about the adventure of Bilbo Baggins.',
                    status: 'borrowed',
                    category: 'fiction'
                },
                {
                    id: 10,
                    title: 'Moby Dick',
                    author: 'Herman Melville',
                    isbn: '978-0-14-243724-7',
                    description: 'A novel about the voyage of the whaling ship Pequod.',
                    status: 'available',
                    category: 'classics'
                },
                {
                    id: 11,
                    title: 'War and Peace',
                    author: 'Leo Tolstoy',
                    isbn: '978-0-14-303999-0',
                    description: 'A novel that chronicles the French invasion of Russia.',
                    status: 'borrowed',
                    category: 'classics'
                },
                {
                    id: 12,
                    title: 'The Odyssey',
                    author: 'Homer',
                    isbn: '978-0-14-026886-7',
                    description: 'An ancient Greek epic poem about Odysseus journey home.',
                    status: 'available',
                    category: 'classics'
                },
                {
                    id: 13,
                    title: 'Crime and Punishment',
                    author: 'Fyodor Dostoevsky',
                    isbn: '978-0-14-310763-7',
                    description: 'A psychological novel about a young man in St. Petersburg.',
                    status: 'borrowed',
                    category: 'classics'
                },
                {
                    id: 14,
                    title: 'The Alchemist',
                    author: 'Paulo Coelho',
                    isbn: '978-0-06-250217-4',
                    description: 'A philosophical book about a shepherd boy journey.',
                    status: 'available',
                    category: 'fiction'
                },
                {
                    id: 15,
                    title: 'The Da Vinci Code',
                    author: 'Dan Brown',
                    isbn: '978-0-385-50420-5',
                    description: 'A mystery thriller novel involving secret societies.',
                    status: 'borrowed',
                    category: 'fiction'
                },
                {
                    id: 16,
                    title: 'Data Structures and Algorithms in C++',
                    author: 'Michael T. Goodrich',
                    isbn: '978-0-470-63166-3',
                    description: 'Comprehensive guide to data structures and algorithm analysis with C++ implementations.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 17,
                    title: 'Introduction to Algorithms',
                    author: 'Thomas H. Cormen',
                    isbn: '978-0-262-03384-8',
                    description: 'The definitive textbook on algorithms and data structures for computer science.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 18,
                    title: 'Engineering Mathematics',
                    author: 'B.S. Grewal',
                    isbn: '978-81-7409-195-5',
                    description: 'Essential mathematics textbook for engineering students covering all branches.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 19,
                    title: 'Digital Signal Processing',
                    author: 'John G. Proakis',
                    isbn: '978-0-13-187374-2',
                    description: 'Fundamental concepts and techniques in digital signal processing.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 20,
                    title: 'Computer Organization and Architecture',
                    author: 'William Stallings',
                    isbn: '978-0-13-409266-9',
                    description: 'Comprehensive coverage of computer organization and architecture principles.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 21,
                    title: 'Operating System Concepts',
                    author: 'Abraham Silberschatz',
                    isbn: '978-1-118-06333-0',
                    description: 'The dinosaur book - essential guide to operating system design and implementation.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 22,
                    title: 'Database Management Systems',
                    author: 'Raghu Ramakrishnan',
                    isbn: '978-0-07-246563-1',
                    description: 'Complete guide to database design, implementation, and management.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 23,
                    title: 'Computer Networks',
                    author: 'Andrew S. Tanenbaum',
                    isbn: '978-0-13-212695-3',
                    description: 'Comprehensive treatment of computer networking protocols and architectures.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 24,
                    title: 'Artificial Intelligence: A Modern Approach',
                    author: 'Stuart Russell',
                    isbn: '978-0-13-604259-4',
                    description: 'The most comprehensive AI textbook covering theory and practice.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 25,
                    title: 'Machine Learning',
                    author: 'Tom M. Mitchell',
                    isbn: '978-0-07-042807-2',
                    description: 'Introduction to machine learning algorithms and their applications.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 26,
                    title: 'Web Development with Node and Express',
                    author: 'Ethan Brown',
                    isbn: '978-1-491-94930-6',
                    description: 'Modern web development using Node.js and Express framework.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 27,
                    title: 'Python Programming: An Introduction',
                    author: 'John Zelle',
                    isbn: '978-1-59028-241-1',
                    description: 'Introduction to computer science and programming using Python.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 28,
                    title: 'Java: The Complete Reference',
                    author: 'Herbert Schildt',
                    isbn: '978-1-259-58551-6',
                    description: 'Comprehensive guide to Java programming language and APIs.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 29,
                    title: 'Engineering Physics',
                    author: 'H.K. Malik',
                    isbn: '978-81-203-3984-1',
                    description: 'Fundamental physics concepts applied to engineering problems.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 30,
                    title: 'Digital Electronics',
                    author: 'M. Morris Mano',
                    isbn: '978-0-13-274018-0',
                    description: 'Principles and practices of digital circuit design and analysis.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 31,
                    title: 'Algorithm Design',
                    author: 'Kleinberg & Tardos',
                    isbn: '978-0-321-29535-4',
                    description: 'Comprehensive introduction to algorithm design techniques and analysis.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 32,
                    title: 'Software Engineering',
                    author: 'Ian Sommerville',
                    isbn: '978-0-13-705346-9',
                    description: 'Complete guide to software engineering principles and practices.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 33,
                    title: 'Computer Graphics',
                    author: 'Donald Hearn',
                    isbn: '978-0-13-149970-5',
                    description: 'Principles and practice of computer graphics programming.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 34,
                    title: 'Theory of Computation',
                    author: 'Michael Sipser',
                    isbn: '978-1-133-18779-0',
                    description: 'Introduction to the theory of computation and automata.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 35,
                    title: 'Compiler Design',
                    author: 'Alfred V. Aho',
                    isbn: '978-0-321-48681-3',
                    description: 'Principles, techniques, and tools for compiler design.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 36,
                    title: 'Cloud Computing',
                    author: 'Thomas Erl',
                    isbn: '978-0-13-702050-8',
                    description: 'Complete guide to cloud computing concepts and patterns.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 37,
                    title: 'Cybersecurity Essentials',
                    author: 'Keith Strassberg',
                    isbn: '978-0-7897-4532-1',
                    description: 'Fundamental concepts of cybersecurity and network protection.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 38,
                    title: 'Data Mining',
                    author: 'Jiawei Han',
                    isbn: '978-0-12-381479-1',
                    description: 'Concepts and techniques for data mining and knowledge discovery.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 39,
                    title: 'Blockchain Technology',
                    author: 'Andreas Antonopoulos',
                    isbn: '978-1-491-90474-3',
                    description: 'Comprehensive guide to blockchain technology and applications.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 40,
                    title: 'Internet of Things',
                    author: 'David Hanes',
                    isbn: '978-1-58714-346-8',
                    description: 'Complete guide to IoT architecture, protocols, and applications.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 41,
                    title: 'Deep Learning',
                    author: 'Ian Goodfellow',
                    isbn: '978-0-262-03561-3',
                    description: 'Comprehensive introduction to deep learning and neural networks.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 42,
                    title: 'Quantum Computing',
                    author: 'Michael Nielsen',
                    isbn: '978-1-107-00217-3',
                    description: 'Introduction to quantum computing and quantum information.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 43,
                    title: 'Robotics',
                    author: 'John Craig',
                    isbn: '978-0-13-348979-8',
                    description: 'Introduction to robotics: mechanics and control.',
                    status: 'available',
                    category: 'technical'
                },
                {
                    id: 44,
                    title: 'Big Data Analytics',
                    author: 'E. Alpaydin',
                    isbn: '978-0-262-03401-2',
                    description: 'Machine learning and big data analytics techniques.',
                    status: 'borrowed',
                    category: 'technical'
                },
                {
                    id: 45,
                    title: 'Mobile App Development',
                    author: 'Bill Phillips',
                    isbn: '978-0-13-419143-1',
                    description: 'Complete guide to Android mobile application development.',
                    status: 'available',
                    category: 'technical'
                }
            ];
            setBooks(sampleBooks);
            localStorage.setItem('libraryBooks', JSON.stringify(sampleBooks));
        }
    };

    const saveBooks = (updatedBooks) => {
        setBooks(updatedBooks);
        localStorage.setItem('libraryBooks', JSON.stringify(updatedBooks));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (editingBook) {
            const updatedBooks = books.map(book =>
                book.id === editingBook.id
                    ? { ...formData, id: editingBook.id, category: formData.category || 'technical' }
                    : book
            );
            saveBooks(updatedBooks);
        } else {
            const newBook = {
                ...formData,
                id: Date.now(),
                category: formData.category || 'technical'
            };
            saveBooks([...books, newBook]);
        }

        resetForm();
        setShowModal(false);
    };

    const resetForm = () => {
        setFormData({
            title: '',
            author: '',
            isbn: '',
            description: '',
            status: 'available',
            category: 'technical'
        });
        setEditingBook(null);
    };

    const handleEdit = (book) => {
        setEditingBook(book);
        setFormData({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            description: book.description,
            status: book.status,
            category: book.category || 'technical'
        });
        setShowModal(true);
    };

    const handleDelete = (bookId) => {
        if (window.confirm('Are you sure you want to delete this book?')) {
            const updatedBooks = books.filter(book => book.id !== bookId);
            saveBooks(updatedBooks);
        }
    };

    const toggleStatus = (bookId) => {
        const updatedBooks = books.map(book =>
            book.id === bookId
                ? { ...book, status: book.status === 'available' ? 'borrowed' : 'available' }
                : book
        );
        saveBooks(updatedBooks);
    };

    const filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             book.isbn.includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const stats = {
        total: books.length,
        available: books.filter(book => book.status === 'available').length,
        borrowed: books.filter(book => book.status === 'borrowed').length
    };

    return (
        <div className="container">
            <header className="header">
                <h1>📚 Library Management System</h1>
                <p>Manage your book collection with ease</p>
            </header>

            <main className="main-content">
                <div className="stats">
                    <div className="stat-card">
                        <div className="stat-number">{stats.total}</div>
                        <div className="stat-label">Total Books</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.available}</div>
                        <div className="stat-label">Available</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.borrowed}</div>
                        <div className="stat-label">Borrowed</div>
                    </div>
                </div>

                <div className="controls">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search by title, author, or ISBN..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Books</option>
                            <option value="available">Available</option>
                            <option value="borrowed">Borrowed</option>
                        </select>
                    </div>
                    <div className="nav-buttons">
                        <a href="landing.html" className="btn btn-secondary">
                            <i>🏠</i> Home
                        </a>
                        <a href="books.html" className="btn btn-secondary">
                            <i>📚</i> Browse Books
                        </a>
                        <button className="btn btn-secondary back-btn" onClick={() => window.history.back()}>
                            <i>⬅️</i> Back
                        </button>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            resetForm();
                            setShowModal(true);
                        }}
                    >
                        ➕ Add New Book
                    </button>
                </div>

                {filteredBooks.length === 0 ? (
                    <div className="empty-state">
                        <h3>No books found</h3>
                        <p>{searchTerm || statusFilter !== 'all' ? 'Try adjusting your search or filters' : 'Start by adding your first book to the library'}</p>
                        {!searchTerm && statusFilter === 'all' && (
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowModal(true)}
                            >
                                Add Your First Book
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="books-grid">
                        {filteredBooks.map(book => (
                            <div key={book.id} className="book-card">
                                <div className="book-header">
                                    <div>
                                        <div className="book-title">{book.title}</div>
                                        <div className="book-author">by {book.author}</div>
                                        <div className="book-isbn">ISBN: {book.isbn}</div>
                                    </div>
                                </div>
                                <div className={`book-status status-${book.status}`}>
                                    {book.status === 'available' ? '✅ Available' : '📖 Borrowed'}
                                </div>
                                <div className="book-description">
                                    {book.description || 'No description available.'}
                                </div>
                                <div className="book-actions">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEdit(book)}
                                    >
                                        ✏️ Edit
                                    </button>
                                    <button
                                        className={`btn ${book.status === 'available' ? 'btn-secondary' : 'btn-primary'}`}
                                        onClick={() => toggleStatus(book.id)}
                                    >
                                        {book.status === 'available' ? '📖 Borrow' : '↩️ Return'}
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(book.id)}
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {showModal && (
                <div className="modal active">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
                            <button
                                className="close-btn"
                                onClick={() => {
                                    setShowModal(false);
                                    resetForm();
                                }}
                            >
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="title">Title *</label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="author">Author *</label>
                                <input
                                    type="text"
                                    id="author"
                                    name="author"
                                    value={formData.author}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="isbn">ISBN *</label>
                                <input
                                    type="text"
                                    id="isbn"
                                    name="isbn"
                                    value={formData.isbn}
                                    onChange={handleInputChange}
                                    placeholder="978-0-123456-78-9"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Enter a brief description of the book..."
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="status">Status</label>
                                <select
                                    id="status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                >
                                    <option value="available">Available</option>
                                    <option value="borrowed">Borrowed</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="category">Category</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                >
                                    <option value="technical">Technical</option>
                                    <option value="fiction">Fiction</option>
                                    <option value="classics">Classics</option>
                                </select>
                            </div>
                            <div className="book-actions">
                                <button type="submit" className="btn btn-primary">
                                    {editingBook ? '💾 Update Book' : '➕ Add Book'}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowModal(false);
                                        resetForm();
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

ReactDOM.render(<LibraryManagement />, document.getElementById('root'));
