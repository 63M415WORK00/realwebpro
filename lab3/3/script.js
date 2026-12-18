// รายชื่อนักศึกษา 8 คน (แก้ชื่อได้ตามที่อาจารย์ต้องการ)
const students = [
  { id: 1, name: "สมชาย",  score: 0, grade: "" },
  { id: 2, name: "สมหญิง", score: 0, grade: "" },
  { id: 3, name: "สมศรี",  score: 0, grade: "" },
  { id: 4, name: "สมปอง",  score: 0, grade: "" },
  { id: 5, name: "สมเกียรติ", score: 0, grade: "" },
  { id: 6, name: "สมบัติ", score: 0, grade: "" },
  { id: 7, name: "สมฤดี", score: 0, grade: "" },
  { id: 8, name: "สมจิตร", score: 0, grade: "" },
];

const tbody = document.getElementById("tbody");
const btnGrade = document.getElementById("btnGrade");
const btnRandom = document.getElementById("btnRandom");

// สุ่มเลขจำนวนเต็มแบบ inclusive (รวม min/max)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// แปลงคะแนน -> เกรด ตามโจทย์
function scoreToGrade(score) {
  if (score >= 80 && score <= 100) return "A";
  if (score >= 70 && score <= 79)  return "B";
  if (score >= 60 && score <= 69)  return "C";
  if (score >= 50 && score <= 59)  return "D";
  return "F"; // น้อยกว่า 50
}

function renderTable() {
  tbody.innerHTML = "";
  for (const s of students) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.score}</td>
      <td>${s.grade}</td>
    `;
    tbody.appendChild(tr);
  }
}

// สุ่มคะแนน 40–100 และล้างเกรดก่อน
function randomScores() {
  for (const s of students) {
    s.score = randomInt(40, 100);
    s.grade = ""; // ยังไม่คำนวณเกรดจนกดปุ่ม
  }
  renderTable();
}

// คำนวณเกรดเมื่อกดปุ่ม
function calculateGrades() {
  for (const s of students) {
    s.grade = scoreToGrade(s.score);
  }
  renderTable();
}

// เริ่มต้น: สุ่มคะแนนทันทีเมื่อเปิดหน้าเว็บ
randomScores();

// ปุ่มคำนวณเกรด
btnGrade.addEventListener("click", calculateGrades);
