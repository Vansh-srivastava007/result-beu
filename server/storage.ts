import { type Student, type InsertStudent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getStudent(id: string): Promise<Student | undefined>;
  getStudentByRegistrationNumber(registrationNumber: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  getAllStudents(): Promise<Student[]>;
}

export class MemStorage implements IStorage {
  private students: Map<string, Student>;

  constructor() {
    this.students = new Map();
    
    // Initialize with some sample data for testing
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    const sampleStudents: InsertStudent[] = [
      {
        registrationNumber: "BEU2025001",
        name: "Rahul Kumar",
        course: "B.Tech",
        semester: "1st Semester Examination, 2025",
        college: "College of Engineering, Patna",
        resultsAvailable: true,
        resultStatus: "available"
      },
      {
        registrationNumber: "BEU2025002",
        name: "Priya Singh",
        course: "B.Tech",
        semester: "1st Semester Examination, 2025",
        college: "Institute of Technology, Bihar",
        resultsAvailable: false,
        resultStatus: "hold"
      },
      {
        registrationNumber: "BEU2025003",
        name: "Amit Sharma",
        course: "B.Tech",
        semester: "1st Semester Examination, 2025",
        college: "Engineering College, Darbhanga",
        resultsAvailable: false,
        resultStatus: "missing_assessment"
      }
    ];

    for (const student of sampleStudents) {
      await this.createStudent(student);
    }
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async getStudentByRegistrationNumber(registrationNumber: string): Promise<Student | undefined> {
    return Array.from(this.students.values()).find(
      (student) => student.registrationNumber === registrationNumber,
    );
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = randomUUID();
    const student: Student = { 
      id,
      registrationNumber: insertStudent.registrationNumber,
      name: insertStudent.name,
      course: insertStudent.course || "B.Tech",
      semester: insertStudent.semester,
      college: insertStudent.college,
      resultsAvailable: insertStudent.resultsAvailable || false,
      resultStatus: insertStudent.resultStatus || "pending"
    };
    this.students.set(id, student);
    return student;
  }

  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }
}

export const storage = new MemStorage();
