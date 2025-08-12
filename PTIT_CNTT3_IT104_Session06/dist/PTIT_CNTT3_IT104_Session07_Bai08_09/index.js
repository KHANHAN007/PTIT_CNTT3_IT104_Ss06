"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    id;
    name;
    contact;
    status;
    lendedBooks = [];
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books = [];
    members = [];
    addBook(book) {
        this.books.push(book);
        console.log(`Book with ID ${book.id} added to the library.`);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("No books in the library.");
            return;
        }
        console.log("Books in the library:");
        this.books.forEach((book) => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`);
        });
    }
    registerMember(member) {
        this.members.push(member);
        console.log(`Member with ID ${member.id} registered.`);
    }
    blockMember(id) {
        const member = this.members.find(m => m.id === id);
        if (member) {
            member.status = "blocked";
            console.log(`Member with ID ${id} is now blocked.`);
        }
        else {
            console.log(`Member with ID ${id} not found.`);
        }
    }
    showMembers() {
        if (this.members.length === 0) {
            console.log("No members in the library.");
            return;
        }
        console.log("Members in the library:");
        this.members.forEach((member) => {
            console.log(`ID: ${member.id}, Name: ${member.name}, Contact: ${member.contact}, Status: ${member.status}`);
        });
    }
}
const library = new Library();
const book1 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 5, "available");
const book2 = new Book(2, "To Kill a Mockingbird", "Harper Lee", 3, "available");
const book3 = new Book(3, "1984", "George Orwell", 2, "available");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.showBooks();
const member1 = new Member(101, "Nguyễn Văn C", "0123-456-789", "active");
const member2 = new Member(102, "Trần Thị D", "0987-654-321", "active");
library.registerMember(member1);
library.registerMember(member2);
library.showMembers();
library.blockMember(102);
library.showMembers();
//# sourceMappingURL=index.js.map