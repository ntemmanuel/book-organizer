const books = [
  {
    title: 'The Great Gatsby',
    authorName: 'F. Scott Fitzgerald',
    releaseYear: 1925,
  },
  { title: '1984', authorName: 'George Orwell', releaseYear: 1949 },
  {
    title: 'The Catcher in the Rye',
    authorName: 'J.D. Salinger',
    releaseYear: 1951,
  },
  { title: 'The Hobbit', authorName: 'J.R.R. Tolkien', releaseYear: 1937 },
];

// Callback function to compare release years
const sortByYear = (bookA, bookB) => {
  if (bookA.releaseYear < bookB.releaseYear) {
    return -1;
  }
  if (bookA.releaseYear > bookB.releaseYear) {
    return 1;
  }
  return 0;
};

// Filter out books written after 1950 (keeping 1950 and earlier)
const filteredBooks = books.filter((book) => book.releaseYear <= 1950);

// Sort the filtered array in place using the callback function
filteredBooks.sort(sortByYear);

console.log(filteredBooks);
