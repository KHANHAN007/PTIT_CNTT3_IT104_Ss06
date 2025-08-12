"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Lớp trừu tượng có abstract method
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    // Method thông thường: lớp con có thể dùng hoặc override
    printName() {
        console.log(`Animal name: ${this.name}`);
    }
}
// Lớp con bắt buộc implement abstract method
class Cat extends Animal {
    makeNoise() {
        console.log("Meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("Gâu gâu");
    }
}
const myCat = new Cat("Mèo Ngu");
const myDog = new Dog("Chó Đần");
myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();
//# sourceMappingURL=index.js.map