// index.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// เพิ่มใช้งานไฟล์ => ต่อกับ DB
const conn = require('./dbconn.js');

// static resourse
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');

// routing
app.get('/', function (req, res) {

    // ให้แสดงข้อมูล จาก table instructor และ teaches
    // ดังนี้ ID name dept_name course_id semester year

    const sql = `
SELECT 
  song AS song_name,
  artist AS artist_name,
  year AS song_release_date,
  genre AS song_type,
  album_cover
FROM songs;

`;

    conn.query(sql, function (err, result, fields) {
        if (err) throw err;
        console.log(result);
        res.render('index', { data: result })
        // res.end()
    })
});

app.listen(port, () => {
    console.log(`listening to port ${port}`);
}); 