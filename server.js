const express=require('express');
const app=express();

const ipRoute=require("./routes/ip");

//JSON parser
app.use(express.json());

// Tesing,,,,
app.use('/check',(req,res)=>{
    res.status(200).json("Api Running");
}); 

app.set('trust proxy', true);
app.use('/api',ipRoute);

app.listen(5000,'0.0.0.0',(err)=>{

    if(err){
        console.log(err);
        return;
    }
    console.log(`Server running at http://0.0.0.0:${5000}`);
});



