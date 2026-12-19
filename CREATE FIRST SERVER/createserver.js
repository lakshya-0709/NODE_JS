const http=require("http")
const server = http.createServer((req,res)=>{
    console.log(req);
    res.end("HELLO JI")
})
const PORT=3000;
server.listen(PORT,()=>{
    console.log(`server run at http://localhost:${PORT}`)
})