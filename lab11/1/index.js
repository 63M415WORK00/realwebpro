const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");

// connect database
const db = new sqlite3.Database("customers.db");

// (A) อ่านข้อมูลจาก database 1 รายการ
app.get("/", (req, res) => {
  db.all("SELECT * FROM customers", (err, row) => {
    if (err) {
      return res.send(err.message);
    }
    let newrow = row[Math.floor(Math.random()*19)]
    console.log(newrow)
    res.render("form", { data: newrow });
  });
});

// (B) Save Data → เก็บลง cookie
app.post("/save", (req, res) => {
  res.cookie("employee", req.body);
  res.render("form", { data: {} });
});

// (C) Show Data → เอาจาก cookie มาแสดง
app.get("/show", (req, res) => {
  const data = req.cookies.employee || {};
  res.render("form", { data: data });
});

// (D) Clear Data → ลบ cookie
app.get("/clear", (req, res) => {
  res.clearCookie("employee");
  res.render("form", { data: {} }); 
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});