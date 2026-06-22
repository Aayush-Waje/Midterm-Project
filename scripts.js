let books = [
    {
        title: "Dune",
        author: "Frank Herbert",
        series: "Dune",
        year: 1965
    },
    {
        title: "Dune Messiah",
        author: "Frank Herbert",
        series: "Dune",
        year: 1969
    },
    {
        title: "Children of Dune",
        author: "Frank Herbert",
        series: "Dune",
        year: 1976
    },
    {
        title: "God Emperor of Dune",
        author: "Frank Herbert",
        series: "Dune",
        year: 1981
    },
    {
        title: "A Game of Thrones",
        author: "George R. R. Martin",
        series: "A Song of Ice and Fire",
        year: 1996
    },
    {
        title: "A Clash of Kings",
        author: "George R. R. Martin",
        series: "A Song of Ice and Fire",
        year: 1998
    },
    {
        title: "A Storm of Swords",
        author: "George R. R. Martin",
        series: "A Song of Ice and Fire",
        year: 2000
    },
    {
        title: "A Feast for Crows",
        author: "George R. R. Martin",
        series: "A Song of Ice and Fire",
        year: 2005
    }
];

const displayBooks = function() {
    let bookList = document.querySelector("#bookList");
    bookList.innerHTML = "";
    books.forEach(function(book) {
        let listItem = document.createElement("li");
        listItem.textContent = book.title + " by " + book.author;
        bookList.append(listItem);
    });
};
const createBook = function() {
    let title = document.querySelector("#newTitle").value;
    let author = document.querySelector("#newAuthor").value;
    let series = document.querySelector("#newSeries").value;
    let year = document.querySelector("#newYear").value;
    if (title == "" || author == "" || series == "" || year == "") {
        alert("Please enter all book information.");
        return;
    }
    let existingBook = books.find(function(book) {
        return book.title.toLowerCase() == title.toLowerCase();
    });
    if (existingBook != undefined) {
        alert("That book is already in the collection.");
        return;
    }
    let newBook = {
        title: title,
        author: author,
        series: series,
        year: Number(year)
    };
    books.push(newBook);
    displayBooks();
    document.querySelector("#newTitle").value = "";
    document.querySelector("#newAuthor").value = "";
    document.querySelector("#newSeries").value = "";
    document.querySelector("#newYear").value = "";
    alert("Book Added.");
};
const readBook = function() {
    let title = document.querySelector("#readTitle").value;
    let foundBook = books.find(function(book) {
        return book.title.toLowerCase() == title.toLowerCase();
    });
    let bookDetails = document.querySelector("#bookDetails");
    if (foundBook == undefined) {
        bookDetails.textContent = "Book Not Found.";
    } else {
        bookDetails.textContent = "Title: " + foundBook.title + " | Author: " + foundBook.author + " | Series: " + foundBook.series + " | Year: " + foundBook.year;
    }
};
const updateBook = function() {
    let searchTitle =
        document.querySelector("#updateSearchTitle").value;

    let foundBook = books.find(function(book) {
        return book.title.toLowerCase() == searchTitle.toLowerCase();
    });
    if (foundBook == undefined) {
        alert("Book Not Found.");
        return;
    }
    let newTitle = document.querySelector("#updateTitle").value;
    let newAuthor = document.querySelector("#updateAuthor").value;
    let newSeries = document.querySelector("#updateSeries").value;
    let newYear = document.querySelector("#updateYear").value;
    if (newTitle != "") {
        foundBook.title = newTitle;
    }
    if (newAuthor != "") {
        foundBook.author = newAuthor;
    }
    if (newSeries != "") {
        foundBook.series = newSeries;
    }
    if (newYear != "") {
        foundBook.year = Number(newYear);
    }
    displayBooks();
    document.querySelector("#updateSearchTitle").value = "";
    document.querySelector("#updateTitle").value = "";
    document.querySelector("#updateAuthor").value = "";
    document.querySelector("#updateSeries").value = "";
    document.querySelector("#updateYear").value = "";
    alert("Book Updated.");
};
const deleteBook = function() {
    let title = document.querySelector("#deleteTitle").value;
    let foundBook = books.find(function(book) {
        return book.title.toLowerCase() == title.toLowerCase();
    });
    if (foundBook == undefined) {
        alert("Book Not Found.");
        return;
    }
    let bookIndex = books.indexOf(foundBook);
    books.splice(bookIndex, 1);
    displayBooks();
    document.querySelector("#deleteTitle").value = "";
    document.querySelector("#bookDetails").textContent = "";
    alert("Book Deleted.");
};
displayBooks();
