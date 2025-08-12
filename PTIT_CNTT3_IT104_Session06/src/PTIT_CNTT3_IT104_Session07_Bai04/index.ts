interface Geometry{
    calculateArea(): number;
    calculatePerimeter(): number;
}
class Circle implements Geometry {
    constructor(private radius: number) { }
    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

class Rectangle implements Geometry {
    constructor(private width: number, private height: number) {}
    calculateArea(): number {
        return this.width * this.height;
    }
    calculatePerimeter(): number {
        return 2 * (this.width + this.height);
    }
}
const circle = new Circle(5);
console.log(`Circle area: ${circle.calculateArea().toFixed(2)}`);
console.log(`Circle perimeter: ${circle.calculatePerimeter().toFixed(2)}`);
const rectangle = new Rectangle(4, 6);
console.log(`Rectangle area: ${rectangle.calculateArea()}`);
console.log(`Rectangle perimeter: ${rectangle.calculatePerimeter()}`);