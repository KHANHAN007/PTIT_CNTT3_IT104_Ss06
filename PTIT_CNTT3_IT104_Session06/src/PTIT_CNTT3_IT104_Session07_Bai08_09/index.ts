class Book {
  constructor(
    public readonly id: number,
    public title: string,
    public author: string,
    public stock: number,
    public status: string
    ) { }
}

class Member {
    lendedBooks: LendedBook[] = [];

    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public status: string 
    ) {}
}
class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: Date
    ) {}
}

class Library { 
    books:Book[] = [];
    members: Member[] = [];
    addBook(book: Book): void {
        this.books.push(book);
        console.log(`Book with ID ${book.id} added to the library.`);
    }

    showBooks(): void {
        if (this.books.length === 0) {
            console.log("No books in the library.");
            return;
        }
        console.log("Books in the library:");
        this.books.forEach((book) => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`);
        });
    }
    registerMember(member: Member): void { 
        this.members.push(member);
        console.log(`Member with ID ${member.id} registered.`);
    }
    blockMember(id: number): void {
        const member = this.members.find(m => m.id === id);
        if (member) {
            member.status = "blocked";
            console.log(`Member with ID ${id} is now blocked.`);
        } else {
            console.log(`Member with ID ${id} not found.`);
        }
    }
    showMembers(): void { 
        if(this.members.length === 0) {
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