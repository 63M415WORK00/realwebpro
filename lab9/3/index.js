const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// Connect to SQLite database
let db = new sqlite3.Database('producttrack.db', (err) => {    
  if (err) {
      return console.error(err.message);
  }
  console.log('Connected to the SQlite database.');
});


// static resourse & templating engine
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

// Set EJS as templating engine
app.set('view engine', 'ejs');


// routing path
app.get('/', function (req, res) {

  db.all("SELECT * FROM product_track", [], (err, rows) => {
    if (err) {
      console.log(err);
    }

    res.render('form', { data: rows });
  });

});
// เพิ่มคำสั่งซื้อ
app.post('/add', (req, res) => {
  const { customer, product, address, phone } = req.body;

  db.run(
    `INSERT INTO product_track (customer, product, address, tel, status)
     VALUES (?, ?, ?, ?, 'รอดำเนินการ')`,
    [customer, product, address, phone],
    (err) => {
      if (err) {
        console.log(err);
      }
      res.redirect('/');
    }
  );
});

// อัปเดตสถานะ
app.post('/update', (req, res) => {
  const { id, status } = req.body;

  db.run(
    `UPDATE product_track SET status = ? WHERE ID = ?`,
    [status, id],
    (err) => {
      if (err) console.log(err);
      res.redirect('/');
    }
  );
});
// Starting the server
app.listen(port, () => {
   console.log("Server started.");
 });