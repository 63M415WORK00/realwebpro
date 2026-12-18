const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// static resourse & templating engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Connect to SQLite database
let db = new sqlite3.Database('todolist.db', (err) => {    
  if (err) {
      return console.error(err.message);
  }
  console.log('Connected to the SQlite database.');
});

//สร้าง table
app.get('/create', function (req, res) {
    const sql  = ` CREATE TABLE todolist (
    ID INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    Title NVARCHAR(50) NOT NULL,
    Description NVARCHAR(50) NOT NULL,
    Deadline DATE NOT NULL,
    Status BOOLEAN NOT NULL ); `; 

    db.run(sql, (err) => { 
        if (err) {
            return console.error('Error creating table:', err.message); 
        } 
        console.log('Table created successful'); 
    });  
});

//API
app.get('/api/todolist', (req, res) => {
    db.all("SELECT * FROM todos", [], (err, rows) => {
        res.json(rows)
    })
})

// ดึงข้อมูลจาก db มาในชื่อ data
app.get('/', function (req, res) {
  const query = 'SELECT * FROM todolist; ';
  console.log(query)
  db.all(query, (err, rows) => {
    if (err) {
      console.log(err.message);
    }
    res.render('show', { data : rows });
  });
});

//insert
app.post('/api/todolist', (req, res) => {
    const { Title, Description, Deadline } = req.body

    db.run(
        "INSERT INTO todolist (Title, Description, Deadline, Status) VALUES (?, ?, ?, ?)",
        [Title, Description, Deadline, 0],
        function(err) {
            if (err) return res.send(err.message)
            res.redirect("/")   // กลับหน้าหลักหลังเพิ่มเสร็จ
        }
    )
})

app.get('/add', (req, res) => {
    res.render('form')
})

app.listen(port, () => {
  console.log(`Starting server at port ${port}`);
});