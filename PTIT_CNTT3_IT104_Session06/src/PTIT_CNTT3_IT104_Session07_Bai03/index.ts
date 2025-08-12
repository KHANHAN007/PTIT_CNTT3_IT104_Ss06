// Lớp trừu tượng có abstract method
abstract class Animal {
    constructor(protected name: string) {}

    // Abstract method: lớp con bắt buộc override
    abstract makeNoise(): void;

    // Method thông thường: lớp con có thể dùng hoặc override
    printName(): void {
        console.log(`Animal name: ${this.name}`);
    }
}

// Lớp con bắt buộc implement abstract method
class Cat extends Animal {
    makeNoise(): void {
        console.log("Meo meo");
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log("Gâu gâu");
    }
}

const myCat = new Cat("Mèo Ngu");
const myDog = new Dog("Chó Đần");

myCat.printName(); 
myCat.makeNoise();   

myDog.printName(); 
myDog.makeNoise();
