// index.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// เพิ่มใช้งานไฟล์ => ต่อกับ DB
const conn = require('./dbconn.js');

// static resourse & template engine
app.use(express.static('public'));

app.set('view engine', 'ejs');

app.use(express.json());
// routing
app.get('/create', function (req, res) {
    let sql = `CREATE TABLE users (
        username varchar(100) NOT NULL,
        password varchar(100) NOT NULL,
        email varchar(100) NOT NULL,
        firstname varchar(100) NOT NULL,
        lastname varchar(100) NOT NULL,
        age int NOT NULL,
        address varchar(100) NOT NULL,
        phone varchar(100) NOT NULL,
        PRIMARY KEY (username)
    )`;

    conn.query(sql, function (err, result) {
        if (err) throw err;
        console.log("Created successfully.");
    });
})

// หน้า register
app.get('/register', function (req, res) {
    res.sendFile(path.join(__dirname, "/public/register.html"));
});
// หน้า success เมื่อ sign in สำเร็ว
app.get('/success', function (req, res) {
    res.sendFile(path.join(__dirname, "/public/success.html"));
});
// หน้า sign in
app.get('/login', function (req, res) {
    res.sendFile(path.join(__dirname, "/public/login.html"));
});

// หน้า register => ข้อมูลจาก form => insert ลง DB
app.get('/process_get_register', function (req, res) {
    let formdata = {
        username: req.query.username,
        password: req.query.password,
        email: req.query.email,
        firstname: req.query.firstname,
        lastname: req.query.lastname,
        age: req.query.age,
        address: req.query.address,
        phone: req.query.phone
    };
    console.log(formdata);

    let sql = `INSERT INTO users (username, password, email, firstname, lastname, age, address, phone) 
               VALUES ('${formdata.username}', 
                       '${formdata.password}', 
                       '${formdata.email}', 
                       '${formdata.firstname}', 
                       '${formdata.lastname}', 
                       '${formdata.age}', 
                       '${formdata.address}', 
                       '${formdata.phone}')`;
    console.log(sql);

    conn.query(sql, function (err, result) {
        if (err) throw err;
        console.log("1 record inserted");
        res.redirect('/login');
    });
});

// หน้า login => ตรวจสอบข้อมูล user โดยเช็คข้อมูลจากฐานข้อมูล
app.post('/process_get_login', function (req, res) {
    let { identifier, password } = req.body;
    console.log({ identifier, password });

    let sql = `SELECT * FROM users WHERE username = '${identifier}' OR email = '${identifier}'`;
    console.log(sql);

    conn.query(sql, function (err, result) {
        if (err) throw err;
        console.log(result);
        // เงื่อนไขการตรวจสอบ user ที่ sign in
        if (result.length > 0) {
            if (result[0].password == password) {
                console.log("เข้าสู่ระบบสำเร็จ");
                res.json({ message: "เข้าสู่ระบบสำเร็จ" });
                // res.send('เข้าสู่ระบบสำเร็จ');
            } else {
                console.log("รหัสผ่านไม่ถูกต้อง");
                res.json({ message: "รหัสผ่านไม่ถูกต้อง" });
                // res.send('รหัสผ่านไม่ถูกต้อง');
            }
        } else {
            console.log("ไม่พบบัญชีผู้ใช้");
            res.json({ message: "ไม่พบบัญชีผู้ใช้" });
            // res.send('ไม่พบบัญชีผู้ใช้');
        }
    });
});

app.listen(port, () => {
    console.log(`listening to port ${port}`);
}); 