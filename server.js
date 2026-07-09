const express = require("express");

const app = express();


// Middleware
app.use(express.json());


// Logger Middleware

app.use((req,res,next)=>{

    console.log(
        `${req.method} ${req.url} - ${new Date()}`
    );

    next();

});


// Serve Static Files

app.use(express.static("public"));



// Home Route

app.get("/",(req,res)=>{

    res.send("Welcome to Express Info Server");

});


// About Route

app.get("/about",(req,res)=>{

    res.send(
        "This project is built using Express.js and Node.js"
    );

});


// Contact Route

app.get("/contact",(req,res)=>{

    res.send(
        "Contact us at: info@example.com"
    );

});


// Hello Route Parameter

app.get("/hello/:name",(req,res)=>{

    const name=req.params.name;

    res.send(`Hello ${name}`);

});


// Search Query Parameter

app.get("/search",(req,res)=>{

    const query=req.query.q;

    res.send(
        `Search results for: ${query}`
    );

});


// Weather API Assignment

app.get("/weather/:city",(req,res)=>{

    const city=req.params.city;


    res.json({

        city:city,

        temp:"30°C"

    });

});


// Users Data

let users=[

    {
        id:1,
        name:"Rahul"
    },

    {
        id:2,
        name:"Aditi"
    }

];


// GET Users API

app.get("/api/users",(req,res)=>{

    res.json(users);

});


// POST Add New User

app.post("/api/users",(req,res)=>{


    const newUser={

        id:users.length+1,

        name:req.body.name

    };


    users.push(newUser);


    res.status(201).json({

        message:"User added successfully",

        user:newUser

    });


});


// POST Form Example

app.post("/submit",(req,res)=>{

    res.send("Form submitted successfully");

});



// 404 Error

app.use((req,res)=>{

    res.status(404).send(
        "404 Page Not Found"
    );

});



// Start Server

app.listen(3000,()=>{

    console.log(
        "Server running at http://localhost:3000"
    );

});