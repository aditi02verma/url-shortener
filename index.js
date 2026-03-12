const express=require ("express")
const mongoose = require("mongoose");
require('dotenv').config();
const Url=require("./models/url.model.js")


const app=express();
const PORT=8000

const urlRoute=require("./routes/url.route")

app.listen(PORT,()=>{
    console.log("server started at PORT ${PORT}")
})


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to Atlas'))
  .catch(err => console.error('❌ Connection error:', err));

app.use(express.json())
app.use("/url",urlRoute)

app.get("/:shortId",async (req,res)=>{
    const shortId= req.params.shortId;
   const entry= await Url.findOneAndUpdate({shortId},{
        $push:{
            visitHistory:{
                timestamp:Date.now()
            }

    }})
    res.redirect(entry.inputUrl)
})