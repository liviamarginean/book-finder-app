// script.js

// Function to fetch book data from Open Library API
async function fetchBooks(query) {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        displayResults(data.docs);
    } catch (error) {
        console.error('Fetch error:', error);
        displayError('There was an error fetching the data. Please try again later.');
    }
}

// Function to display results
function displayResults(books) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = ''; // Clear previous results

    if (books.length === 0) {
        resultsContainer.innerHTML = '<p>No results found.</p>';
        return;
    }

    books.forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.classList.add('book');

        const title = book.title || 'No title available';
        const author = book.author_name ? book.author_name.join(', ') : 'Unknown author';
        const coverId = book.cover_i ? book.cover_i : 'No cover available';
        const coverImage = coverId !== 'No cover available' ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : '';

        bookElement.innerHTML = `
            <h3>${title}</h3>
            <p>Author: ${author}</p>
            <img src="${coverImage}" alt="${title} cover" />
        `;
        resultsContainer.appendChild(bookElement);
    });
}

// Function to display error message
function displayError(message) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = `<p>${message}</p>`;
}

// Event listener for user input
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('searchForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        const query = document.getElementById('searchInput').value.trim();
        if (query) {
            fetchBooks(query);
        } else {
            displayError('Please enter a title, author, or keyword.');
        }
    });
});