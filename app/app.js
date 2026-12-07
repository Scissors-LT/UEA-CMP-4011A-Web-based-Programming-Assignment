const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;
const file = path.join(__dirname, 'data', 'signups.json'); // save the signup data here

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
app.post("/sign-up", (req, res)=>{
    // process form data here
    console.log(req.body);

    // trim the inputs and also force it to text just in case someone puts a number as their name or something
    const firstname = String(req.body.firstname).trim();
    const lastname = String(req.body.lastname).trim();
    const email = String(req.body.email).trim();
    const comment = String(req.body.comment).trim();

    // same checks as the browser side checks because its not your computer
    if (firstname.length < 2 || lastname.length < 2 || !email.includes('@') || !email.includes('.') || comment.length > 500){
        return res.redirect('/sign-up.html?thanks=0');
    }

    try {              // V  text to an array
        const list = JSON.parse(fs.readFileSync(file, 'utf8')); // read file as text (utf8 because that seems normal)
        list.push({firstname, lastname, email, comment}); // add the jawn that we just read
        fs.writeFileSync(file, JSON.stringify(list, null, 2)); // save it and turn the array into text. the null, 2 bit adds indenting to the file so it doesnt hurt your eyes as much
        res.redirect('/sign-up.html?thanks=1'); // yayyyy it worked
    }
    catch (err){
        console.log(err);
        res.redirect('/sign-up.html?thanks=0'); // uh oh it didnt work
    }

});

// I would have added the email thank you message with nodemailer or something if I had more time, 
// but I have been too busy with other assignments and my group lowkey hasn't worked on anything for this assignment
// - Willow

app.listen(port, () => {
    console.log(`my app is listening on ${port}`);
});


