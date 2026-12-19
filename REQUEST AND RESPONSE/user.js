const fs = require("fs")
const http = require("http")
const server = http.createServer((req,res)=>{
    console.log(req.url,req.method)
    if(req.url==='/intro'){
        res.write(`<h1>HELLO AND WELCOME!!</h1>`)
        return res.end();
    }
    if(req.url.toLowerCase()==='/submitted' && req.method==='POST'){
        return fs.writeFile('user.txt','LAKSHYA',(err)=>{
            if(err){
                console.log(`error !!!!!`)
                return res.end('ERROR')
            }
            console.log(`FILE CREATED SUCCESSFULLY`)
            res.write(`<h1>FILE CREATED SUCCESSFULLY!!</h1>`)
            return res.end()
        })
    }
    res.write(`
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>REQUEST AND RESPONSEt</title>
</head>
<body>
    <a href="/intro">INTRO</a>
    <br>
    <h1>ENTER YOUR DETAIL</h1>
    <form action="/submitted" method="POST">
        <input type="text" name="username" placeholder="enter your name">
        <br>
        <label for="male">MALE </label>
        <input type = "radio" id="male" name="gender" value="male">
        <label for="female">FEMALE </label>
        <input type = "radio" id="female" name="gender" value="female">
        <br>
        <input type="submit" value="submit">

    </form>
    
</body>
</html>`
    )
    res.end();
})
const PORT=3000;
server.listen(PORT,()=>{
    console.log(`server listening at http://localhost:${PORT}`);
})