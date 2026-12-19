console.log("hello")
const fs=require("fs")
fs.writeFile("new.txt","hello file",(err)=>{
    if(err) console.log("error")
    else console.log("file created with name new.txt")
});
//REPL READ EVAL PRINT LOOP
