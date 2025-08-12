abstract class Shape{
    constructor(public name: string) { }
    getName(): void { 
        console.log(`Shape name: ${this.name}`);   
    };
    abstract getSize(): number;
}

class Rectangle extends Shape{
    constructor(public width: number, public height: number) {
        super("Rectangle");
    }
    
    getSize(): number {
        return this.width * this.height;
    }
}

const rectangle = new Rectangle(5, 10);
rectangle.getName();
console.log(`Rectangle size: ${rectangle.getSize()}`);