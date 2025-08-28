import { Course } from "./course";
import { Student } from "./student";

// ---------- การทำงานหลัก ----------

// นักศึกษา 3 คน แต่ละคนมี 4 วิชา
const s1 = new Student(1, "John", [
    new Course("Math", 85),
    new Course("English", 78),
    new Course("Science", 90),
    new Course("History", 88),
]);

const s2 = new Student(2, "Jane", [
    new Course("Math", 92),
    new Course("English", 81),
    new Course("Science", 76),
    new Course("History", 84),
]);

const s3 = new Student(3, "Alice", [
    new Course("Math", 70),
    new Course("English", 75),
    new Course("Science", 80),
    new Course("History", 85),
]);

let students = [s1, s2, s3];

console.log("=== ข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มวิชาใหม่) ===");
students.forEach(s => s.displayInfo());

// เพิ่มรายวิชาใหม่ให้นักศึกษาแต่ละคน
s1.addCourse(new Course("Art", 95));
s2.addCourse(new Course("PE", 88));
s3.addCourse(new Course("Music", 90));

console.log("=== ข้อมูลนักศึกษาทุกคน (หลังเพิ่มวิชาใหม่) ===");
students.forEach(s => s.displayInfo());
