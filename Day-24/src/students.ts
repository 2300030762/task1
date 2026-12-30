interface Evaluatable {
  getGrade(): string;
}

class Person {
  constructor(
    public name: string,
    public email: string
  ) {}

  describe(): string {
    return `${this.name} <${this.email}>`;
  }
}

class Student extends Person implements Evaluatable {
  constructor(
    public studentId: number,
    name: string,
    public department: string,
    email: string,
    public marks: number
  ) {
    super(name, email);
  }

  getGrade(): string {
    if (this.marks >= 90) return 'A';
    if (this.marks >= 75) return 'B';
    if (this.marks >= 50) return 'C';
    return 'F';
  }

  display(): string {
    return `[${this.studentId}] ${this.describe()} | ${this.department} | Marks: ${this.marks} (${this.getGrade()})`;
  }
}

const students: Student[] = [
  new Student(1, 'Aarav Sharma', 'CSE', 'aarav@example.com', 88),
  new Student(2, 'Diya Nair', 'ECE', 'diya@example.com', 93),
  new Student(3, 'Rohan Verma', 'IT', 'rohan@example.com', 71),
  new Student(4, 'Meera Iyer', 'CSE', 'meera@example.com', 95),
];

for (const student of students) {
  console.log(student.display());
}
