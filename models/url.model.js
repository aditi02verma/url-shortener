
const mongoose= require("mongoose")

const urlSchema= new mongoose.Schema({
    inputUrl:{
        type:String,
        required:true
    },
    shortId:{
        type:String,
        unique:true,
        required:true
    },
    visitHistory:{
        timestamp:[{type: Number}]
    }

},{timestamps:true})

const Url= mongoose.model("Url",urlSchema)
module.exports=Url