const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// Connect to SQLite database
let db = new sqlite3.Database('userdata.db', (err) => {    
  if (err) {
      return console.error(err.message);
  }
  console.log('Connected to the SQlite database.');
});


// static resourse & templating engine
app.use(express.static('view'));
// Set EJS as templating engine
app.set('view engine', 'ejs');


// routing path

// Show Page
app.get('/', function (req, res) {
    const query = 'SELECT * FROM users;';
    // ต้องการให้มีการคืนค่ากลับใช้ all
    db.all(query, (err, rows) => {
      if (err) {
        console.log(err.message);
      }
      console.log(rows);
      res.render('show', { data : rows });
    });
});

// Detail Page
app.get('/detail', function (req, res) {
    const query = `SELECT * FROM users WHERE id=${req.query.id};`;
    // ต้องการให้มีการคืนค่ากลับใช้ all
    console.log(query);
    db.all(query, (err, rows) => {
      if (err) {
        console.log(err.message);
      }
      console.log(rows);
      res.render('detail', { data : rows });
    });
});


// Starting the server
app.listen(port, () => {
   console.log("Server started.");
 });