"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Job type: ${this.type}`);
    }
}
class ParttimeJob extends Job {
    workingHour;
    constructor(workingHour) {
        super("Part-time");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }
    calculateSalary() {
        return 10000000;
    }
}
const parttimeJob = new ParttimeJob(20);
parttimeJob.printType();
console.log(`Part-time job salary: ${parttimeJob.calculateSalary()}`);
const fulltimeJob = new FulltimeJob();
fulltimeJob.printType();
console.log(`Full-time job salary: ${fulltimeJob.calculateSalary()}`);
//# sourceMappingURL=index.js.map