const Credentials=require("./models/credentials.js");
const express=require("express");
const cors=require("cors");
const mongoose=require("mongoose");
const dotenv=require("dotenv");
dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

app.post("/verify",async(req,res)=>{
    try{
        const cred=await Credentials.find({
            "username":req.body.username,
            "password":req.body.password
        });
    




    

    if(cred.length==0){
        return(res.status(404).json({message:"INVALID"}));
    }

    return res.status(200).json({message:"LOGIN SUCCESSFULL"});


}
catch(Error)
{
     return(res.status(404).json({message:"INVALID"}));

}});

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("successfull");
    app.listen(5000,()=>console.log("super"));

})

.catch(error=>console.log(error))

