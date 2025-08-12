"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    getName() {
        console.log(`Shape name: ${this.name}`);
    }
    ;
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    getSize() {
        return this.width * this.height;
    }
}
const rectangle = new Rectangle(5, 10);
rectangle.getName();
console.log(`Rectangle size: ${rectangle.getSize()}`);
//# sourceMappingURL=index.js.map