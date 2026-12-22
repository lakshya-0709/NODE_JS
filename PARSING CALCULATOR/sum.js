const suhandler=((req,res)=>{
    const body = [];
    req.on('data',(chunks)=>{
        console.log(chunks);
        body.push(chunks);
    })
    req.on('end',()=>{
        const bobystr=Buffer.concat(body).toString();
        console.log(bobystr);
        const params=new URLSearchParams(bobystr);
        console.log(params);
        const bobyObj=Object.fromEntries(params);
        console.log(bobyObj);
        const resu=Number(bobyObj.first)+Number(bobyObj.second);
        res.write(`
            <html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ANSWER</title>
</head>
<body>
    <H1>FINAL RESULT</H1>
    <h3>result is ${resu}</h3>
    
</body>
</html>
            `)
    return res.end();
    })
})
exports.sumhandler=suhandler;