const express = require("express");
const path = require("path");
const port = 3000;

// Creating the Express server
const app = express();

// static resourse & templating engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// จาก Web Service ที่อื่น
app.get("/", (req, res) => {

    //  ทุกรายการ  http://webdev.it.kmitl.ac.th:4000/restaurant';
    //  รายละเอียด http://webdev.it.kmitl.ac.th:4000/detail/id ';
    
    const endpoint = 'http://webdev.it.kmitl.ac.th:4000/restaurant';    

    fetch(endpoint)
        .then(response => response.json())
        .then(food => {
            res.render('food', { data: food });            
                        
        })
        .catch(error => {
            console.log(error);
        });
});

app.get("/detail/:id", (req, res) => {

    const id = req.params.id;

    const details = `http://webdev.it.kmitl.ac.th:4000/detail/${id}`;    

    fetch(details)
        .then(response => response.json())
        .then(detail => {
            res.render('detail', { data: detail });            
                        
        })
        .catch(error => {
            console.log(error);
        });
});

app.listen(port, () => {
  console.log(`Starting server at port ${port}`);
});