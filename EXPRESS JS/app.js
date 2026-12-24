//const http = require('http');
const express = require('express')
const app = express();

app.get("/",(req,res,next)=>{
    console.log("1st middleware",req.url,req.method);
    next();
})

app.get("/contacts-details",(req,res,next)=>{
    console.log("2nd middleware",req.url,req.method);
    res.send(`
        <form action="/contacts-details" method="post">
        <input type="text" placeholder="enter mobile number" name="mobile-no">
        <input type="text" placeholder="enter personal email" name="email">
        <br>
        <input type="submit">
        </form>`);
})
app.post("/contacts-details",(req,res,next)=>{
    console.log("3rd middleware",req.url,req.method)
    res.send(`your details submitted successfully`)
})
app.use("/",(req,res,next)=>{
    console.log("another middleware",req.url,req.method);
    res.send(`<p>WELCOME </p>`)
})

//const requestHandler = require('./user');

//const server = http.createServer(app);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});