const mongoose=require("mongoose");
const credentialSchema=new mongoose.Schema({
    "username":String,
    "password":String 
});

module.exports=mongoose.model("credentials",credentialSchema);