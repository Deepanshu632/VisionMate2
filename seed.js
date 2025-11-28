import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Request from "./models/Request.js";
import bcrypt from "bcryptjs";



dotenv.config();

// Connect DB
await mongoose.connect(process.env.MONGO_URI);
console.log("🌱 Connected to DB");

// Clear old data
await User.deleteMany({});
await Request.deleteMany({});
console.log("🧹 Old data removed");

function hash(pw) {
  return bcrypt.hashSync(pw, 10);
}

// -----------------------------------------------------
// 1️⃣ Create Students
// -----------------------------------------------------
const students = await User.insertMany([
  {
    name: "Deepanshu Sharma",
    email: "deepanshu@student.com",
    password: hash("123456"),
    role: "student",
    location: "Delhi",
    subjects: ["Math", "Science"],
    verified: true
  },
  {
    name: "Sanskar Verma",
    email: "sanskar@student.com",
    password: hash("123456"),
    role: "student",
    location: "Mumbai",
    subjects: ["English"],
    verified: true
  }
]);

// -----------------------------------------------------
// 2️⃣ Create Volunteers
// -----------------------------------------------------
const volunteers = await User.insertMany([
  {
    name: "Anjali Singh",
    email: "anjali@volunteer.com",
    password: hash("123456"),
    role: "volunteer",
    location: "Delhi",
    subjects: ["Math"],
    availability: [
      { day: "Monday", startTime: "10:00", endTime: "12:00" }
    ],
    rating: 4.5,
    verified: true
  },
  {
    name: "Rohan Gupta",
    email: "rohan@volunteer.com",
    password: hash("123456"),
    role: "volunteer",
    location: "Mumbai",
    subjects: ["Science", "English"],
    availability: [
      { day: "Tuesday", startTime: "14:00", endTime: "16:00" }
    ],
    rating: 4.8,
    verified: true
  }
]);

// -----------------------------------------------------
// 3️⃣ Create Requests  
// (Student → Volunteer)
// -----------------------------------------------------
await Request.insertMany([
  {
    Student: students[0]._id,
    Volunteer: volunteers[0]._id,
    subject: "Math",
    examDate: new Date("2025-01-20"),
    location: "Delhi",
    status: "pending",
    message: "Need help for mid-term exam."
  },
  {
    Student: students[0]._id,
    Volunteer: volunteers[1]._id,
    subject: "Science",
    examDate: new Date("2025-01-25"),
    location: "Delhi",
    status: "accepted",
    message: "Science exam coming soon."
  },
  {
    Student: students[1]._id,
    Volunteer: volunteers[1]._id,
    subject: "English",
    examDate: new Date("2025-02-01"),
    location: "Mumbai",
    status: "completed",
    message: "Thanks a lot 🙏"
  }
]);

console.log("🌟 Seed Data Added Successfully!");
process.exit(0);
