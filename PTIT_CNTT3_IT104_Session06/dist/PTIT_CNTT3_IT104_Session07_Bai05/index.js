"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor(speed) {
        this.speed = speed;
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`Vehicle sped up to ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
    }
    getSpeed() {
        console.log(`Current speed: ${this.speed} km/h`);
    }
}
const lll = new Vehicle(50);
lll.speedUp(20);
lll.getSpeed();
lll.slowDown(30);
lll.getSpeed();
lll.stop();
lll.getSpeed();
//# sourceMappingURL=index.js.map