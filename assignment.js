 
===========================
 MongoDB Assignment
===========================

// 1. Database create / use
use instituteDB

// 2. Collection create
db.createCollection("students")

// 3. Insert Students Data (कम से कम 5 records)
db.students.insertMany([
  { _id: 1, name: "Ali", age: 18, class: "9th", marks: 55, hobbies: ["Cricket", "Reading"] },
  { _id: 2, name: "Sara", age: 21, class: "12th", marks: 35, hobbies: ["Drawing", "Music"] },
  { _id: 3, name: "Hamza", age: 19, class: "10th", marks: 72, hobbies: ["Cricket", "Football"] },
  { _id: 4, name: "Ayesha", age: 17, class: "11th", marks: 49, hobbies: ["Painting", "Dancing"] },
  { _id: 5, name: "Bilal", age: 16, class: "9th", marks: 65, hobbies: ["Cycling", "Cricket"] }
])

// 4. Students jinke marks 50 se zyada hain
db.students.find({ marks: { $gt: 50 } })

// 5. Students jinki age 20 se kam hai
db.students.find({ age: { $lt: 20 } })

// 6. Students jinke hobbies me "Cricket" shamil ho
db.students.find({ hobbies: "Cricket" })

// 7. Update → jinke marks 40 se kam hain, unke marks ko 45 set karo
db.students.updateMany(
  { marks: { $lt: 40 } },
  { $set: { marks: 45 } }
)

// 8. Delete → class "10th" ke students
db.students.deleteMany({ class: "10th" })

// 9. Sort → saare students ko marks ke descending order me
db.students.find().sort({ marks: -1 })

// 10. Count → total students kitne hain
db.students.countDocuments()
