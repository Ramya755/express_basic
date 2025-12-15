const express =require("express")
const app=express()
app.get("/",(req,res)=>{
    res.send("Hii server,hello");
})

const PORT = 2000;
app.listen(PORT,()=>{
    console.log(`Server Working ${PORT}`);
})