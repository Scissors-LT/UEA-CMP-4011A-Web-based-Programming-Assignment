const express = require("express");
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true}));
app.use(express.json());

// this loads the page from html
app.get("/", (req, res) => {
    res.sendFile('index.html', (err) => {
        if (err)
            console.log(err);
    });
});

// contact form stuff here
app.post("/sign-up.html", (req, res)=>{
    // process form data here
    console.log(req.body);
    const firstname = req.body.firstname;
    const lastname = req.body.lastname
    const email = req.body.email;
    const comment = req.body.comment;
    // res.json({firstname:firstname, lastname:lastname, email:email});
    res.redirect("/sign-up.html?thanks=1");

});

app.listen(port, () => {
    console.log(`my app is listening on ${port}`);
});


