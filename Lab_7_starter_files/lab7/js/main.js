// Lab 7 -- js/main.js: the DOM and the events (no fetch here).
const list = document.querySelector("#book-list");
const countElement = document.querySelector("#count");
let count ;
function createItem(book)
{
    const li = document.createElement("li");
    li.dataset.id = book.id;
    li.textContent = `${book.title} - ${book.author} - ${book.year}`;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent= "LOAN";
    li.append(button);
    count++;
    return li;
}

function render(books)
{
    count = 0;
    list.replaceChildren(...books.map(createItem));
    countElement.textContent = count;
}
async function loadBooks()
{
    const status = document.querySelector("#status");
    status.textContent = "Loading the books...";
    status.classList.remove("error");
    try {
        const books = await getBooks();
        render(books);
        status.textContent = `${books.lentgh} books`;
    } catch(err)
    {
        status.textContent = "Cannot load the books: " + err.message;
        status.className = "error";
    }
    
}
loadBooks();

