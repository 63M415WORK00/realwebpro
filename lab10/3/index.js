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
    
    const endpoint = 'http://localhost:4000/books';    

    fetch(endpoint)
        .then(response => response.json())
        .then(books => {
            res.render('books', { data: books.data });            
                        
        })
        .catch(error => {
            console.log(error);
        });
});

app.listen(port, () => {
  console.log(`Starting server at port ${port}`);
});