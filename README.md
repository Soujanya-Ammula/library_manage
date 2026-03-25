# Library Management System

A modern, responsive library management system built with HTML, CSS, JavaScript, and React.

## Features

- 📚 **Book Management**: Add, edit, delete, and view books
- 🔍 **Search**: Search books by title, author, or ISBN
- 🏷️ **Filter**: Filter books by availability status
- 📊 **Statistics**: View total books, available, and borrowed counts
- 💾 **Local Storage**: Data persists between sessions
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- ✨ **Modern UI**: Clean, gradient-based design with smooth animations

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Core functionality and logic
- **React 18**: Component-based UI framework
- **Babel Standalone**: In-browser JSX transformation

## Project Structure

```
library_manage/
├── index.html          # Main HTML file
├── styles.css          # Complete CSS styling
├── app.js             # React application code
└── README.md          # Project documentation
```

## Getting Started

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - No build process or server required

2. **Adding Books**
   - Click the "Add New Book" button
   - Fill in the book details (title, author, ISBN are required)
   - Click "Add Book" to save

3. **Managing Books**
   - **Edit**: Click the "Edit" button on any book card
   - **Borrow/Return**: Toggle book availability status
   - **Delete**: Remove books from the library

4. **Search and Filter**
   - Use the search bar to find books by title, author, or ISBN
   - Use the status filter to show all, available, or borrowed books

## Features in Detail

### Book Information
- **Title**: Book title (required)
- **Author**: Book author (required)
- **ISBN**: International Standard Book Number (required)
- **Description**: Optional book description
- **Status**: Available or Borrowed

### Statistics Dashboard
- Real-time count of total books
- Number of available books
- Number of borrowed books

### Data Persistence
- All data is stored in browser's localStorage
- Books persist between browser sessions
- Sample books are loaded on first visit

### Responsive Design
- Mobile-first approach
- Adaptive grid layout
- Touch-friendly buttons and controls
- Optimized for all screen sizes

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Sample Data

The application comes with 3 sample books:
1. *The Great Gatsby* by F. Scott Fitzgerald
2. *To Kill a Mockingbird* by Harper Lee
3. *1984* by George Orwell

## Customization

### Colors and Theme
- Modify the gradient colors in `styles.css`
- Main theme: Purple gradient (`#667eea` to `#764ba2`)

### Adding New Features
- The React component structure makes it easy to extend
- Add new fields to the book object in `app.js`
- Update the form and display components accordingly

## License

This project is open source and available under the MIT License.
