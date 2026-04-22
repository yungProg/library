let bookCollection = [];
const newBookBtn = document.querySelector(".new-book-btn");
const dialog = document.querySelector("dialog");
const closeBtn = document.querySelector(".close-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const submitBtn = document.querySelector(".submit-book-btn");
const form = document.querySelector("dialog > form");
let title = document.getElementById("title");
let author = document.getElementById("author");
let pages = document.getElementById("pages");

function Book(title, author, pages, read) {
    if (!new.target){
        throw Error("Use 'new' operator to construct new object")
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID()
}

function addBookToCollection(title, author, pages, read = "Not read") {
    let book = new Book(title, author, pages, read);
    bookCollection.push(book);
    alert(`${title} has been added to your library`)
}

function clearCurrentDisplay() {
    let collectionPage = document.querySelector(".books-collection");
    collectionPage.textContent = ""
}

function displayBooks() {
    const booksDisplay = document.querySelector(".books-collection");
    const bookTemplate = document.querySelector(".book-template");

    bookCollection.forEach((book) => {
        const bookClone = document.importNode(bookTemplate.content, true);
        bookClone.querySelector(".card").dataset.id = book.id;
        bookClone.querySelector(".pages").textContent = `${book.pages} pages`
        bookClone.querySelector(".title").textContent = book.title;
        bookClone.querySelector(".author").textContent = book.author;
        bookClone.querySelector(".read-btn").textContent = book.read;
        bookClone.querySelector(".read-btn").addEventListener("click", () => toggleRead(book.id))
        bookClone.querySelector(".delete-btn").addEventListener("click", () => deleteBook(book.id));
        booksDisplay.appendChild(bookClone);
    })
}

function deleteBook(id){
    bookCollection = bookCollection.filter((book) => id != book.id)
    clearCurrentDisplay();
    displayBooks();
}

function toggleRead(id) {
    bookCollection = bookCollection.map(function(book) {
        if (book.id == id){
            book.read = book.read == "Not read" ? "Read" : "Not read";
            return book;
        }
    })   
    clearCurrentDisplay();
    displayBooks();
}

submitBtn.addEventListener("click", (e) => {
    // e.preventDefault();
    let title = document.getElementById("title");
    let author = document.getElementById("author");
    let pages = document.getElementById("pages");
    if (title.validity.valueMissing) {
        title.setCustomValidity("Enter book's title!");
        return
    } else if (author.validity.valueMissing) {
        author.setCustomValidity("Let us know the author of this book")
        return
    } else if (pages.validity.valueMissing) {
        pages.setCustomValidity("How many pages does this book contain?")
        return
    }
    addBookToCollection(title.value, author.value, pages.value);
    clearCurrentDisplay();
    displayBooks();
    form.reset();
    // dialog.close();
})

function errorHandler(target, message) {
    if(target.validity.valueMissing) {
        target.setCustomValidity(message);
    }else {
        target.setCustomValidity("");
    }
}

title.addEventListener("input", () => errorHandler(title, "Enter book's title!"))
author.addEventListener("input", () => errorHandler(author, "Let us know the author of this book"))
pages.addEventListener("input", () => errorHandler(pages, "How many pages does this book contain?"))


newBookBtn.addEventListener("click", () => {
    dialog.showModal()
})

closeBtn.addEventListener("click", () => {
    dialog.close()
})

cancelBtn.addEventListener("click", () => {
    dialog.close()
})