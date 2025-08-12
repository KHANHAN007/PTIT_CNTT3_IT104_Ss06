abstract class Job{
    constructor(public type: string) { }
    printType(): void {
        console.log(`Job type: ${this.type}`);
    }
    abstract calculateSalary(): number;
}

class ParttimeJob extends Job{
    constructor(public workingHour: number) {
        super("Part-time");
    }
    
    calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

class FulltimeJob extends Job{
    constructor() {
        super("Full-time");
    }
    
    calculateSalary(): number {
        return 10000000;
    }
}
const parttimeJob = new ParttimeJob(20);
parttimeJob.printType();
console.log(`Part-time job salary: ${parttimeJob.calculateSalary()}`);
const fulltimeJob = new FulltimeJob();
fulltimeJob.printType();
console.log(`Full-time job salary: ${fulltimeJob.calculateSalary()}`);