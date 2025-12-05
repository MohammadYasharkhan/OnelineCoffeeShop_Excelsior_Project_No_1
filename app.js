const express=require("express");
const path = require("path");
const port=3000;
const app=express();

app.use(express.static(__dirname));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"Home.html"));
});

app.listen(port,()=>{
    console.log(`server is running on port no ${port}`);
});