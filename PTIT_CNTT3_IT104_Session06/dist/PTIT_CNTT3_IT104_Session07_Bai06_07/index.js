"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
class Classroom {
    students = [];
    showStudents() {
        if (this.students.length === 0) {
            console.log("No students in the classroom.");
            return;
        }
        console.log("Students in the classroom:");
        this.students.forEach((student) => {
            console.log(`ID: ${student.getId()}, Name: ${student.name}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find((student) => student.getId() === id);
    }
    addStudentInClass(id, allStudents) {
        const index = allStudents.findIndex((s) => s.getId() === id);
        if (index !== -1) {
            const student = allStudents.splice(index, 1)[0];
            if (student) {
                this.addStudent(student);
                console.log(`Added student with ID ${id} to the classroom.`);
            }
        }
        else {
            console.log(`Student with ID ${id} not found.`);
        }
    }
    removeStudent(id, allStudents) {
        const index = this.students.findIndex((s) => s.getId() === id);
        if (index !== -1) {
            const student = this.students.splice(index, 1)[0];
            if (student) {
                allStudents.push(student);
                console.log(`Removed student with ID ${id} from the classroom.`);
            }
        }
        else {
            console.log(`Student with ID ${id} not found in the classroom.`);
        }
    }
    editStudent(id, newName) {
        const student = this.students.find((s) => s.getId() === id);
        if (student) {
            student.name = newName;
            console.log(`Updated student with ID ${id} to new name: ${newName}`);
        }
        else {
            console.log(`Student with ID ${id} not found in the classroom.`);
        }
    }
}
const allStudents = [
    new Student(1, "Alice"),
    new Student(2, "Bob"),
    new Student(3, "Charlie"),
    new Student(4, "David"),
    new Student(5, "Eve"),
    new Student(6, "Frank"),
];
const classroom1 = new Classroom();
classroom1.addStudentInClass(1, allStudents);
classroom1.addStudentInClass(2, allStudents);
classroom1.addStudentInClass(3, allStudents);
const classroom2 = new Classroom();
classroom2.addStudentInClass(4, allStudents);
classroom2.addStudentInClass(5, allStudents);
classroom2.addStudentInClass(6, allStudents);
console.log("Classroom 1:");
classroom1.showStudents();
console.log("Classroom 2:");
classroom2.showStudents();
console.log("\nDanh sách tất cả học sinh còn lại:");
if (allStudents.length === 0) {
    console.log("Không còn học sinh nào trong danh sách.");
}
else {
    allStudents.forEach((student) => {
        console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
    });
}
classroom1.removeStudent(2, allStudents);
console.log("\nSau khi xóa học sinh có ID 2 từ Classroom 1:");
classroom1.showStudents();
console.log("Danh sách tất cả học sinh còn lại:");
if (allStudents.length === 0) {
    console.log("Không còn học sinh nào trong danh sách.");
}
else {
    allStudents.forEach((student) => {
        console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
    });
}
classroom2.editStudent(5, "Eve Updated");
console.log("\nSau khi cập nhật tên học sinh có ID 5 trong Classroom 2:");
classroom2.showStudents();
//# sourceMappingURL=index.js.map