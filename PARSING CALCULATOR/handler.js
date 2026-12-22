const {sumhandler}=require('./sum')
const userhandler=((req,res)=>{
    console.log(req.url,req.method);
    if(req.url==='/'){
        res.write(`
            <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CALCULATING TWO NUMBER</title>
</head>
<body>
    <H1>THIS IS A WEBSITE FOR CALCULATING TWO NUMBER</H1>
    <a href="/calculating">CLICK FOR CLACULATOR</a>
    
</body>
</html>
 `
        )
        return res.end();
    }
    if(req.url==="/calculating"){
        res.write(`
            <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CALCULATOR</title>
</head>
<body>
    <H1>CALCULATOR</H1>
    <form action="/result" method="POST">
        <input type="text" placeholder="enter first number" name="first">
        <input type="text" placeholder="enter second number" name="second">
        <br>
        <input type="submit" value="click me">
    </form>
    
</body>
</html>
            `)
            return res.end();
    }
    if(req.url==="/result" && req.method==="POST"){
        return sumhandler(req,res);
    }
    res.write(`
        <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CALCULATING TWO NUMBER</title>
</head>
<body>
    <H1>ERROR IN ENTERING URL</H1>
</body>
</html>
        `)
    return res.end()
})
exports.requesthandler=userhandler;