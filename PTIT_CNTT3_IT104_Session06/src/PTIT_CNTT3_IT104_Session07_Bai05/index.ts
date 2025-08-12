interface changeSpeed {
  speedUp(amount: number): void;
  slowDown(amount: number): void;
  stop(): void;
}

class Vehicle implements changeSpeed {
  constructor(private speed: number) {}
  slowDown(amount: number): void {
    this.speed = Math.max(0, this.speed - amount);
  }
  speedUp(amount: number): void {
    this.speed += amount;
    console.log(`Vehicle sped up to ${this.speed} km/h`);
  }
  stop(): void {
    this.speed = 0;
  }
  getSpeed(): void{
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