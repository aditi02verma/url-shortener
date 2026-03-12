const {nanoid}= require ("nanoid")
const Url=require("../models/url.model.js")
const { body } = require("framer-motion/client")


async function handleGenerateNewShortUrl(req,res){

 const body=req.body;

 if(!body.url){
    return res.status(400).json({error:"url is required"})
 }
const shortID=nanoid(8)

await Url.create({
    shortId:shortID,
    inputUrl:body.url,
    visitHistory:[]


})

return res.json({id:shortID})
}

async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
    const result=await Url.findOne({shortId})
    return res.json({totalClicks:result.visitHistory.length,analytics:result.visitHistory})
}


module.exports={handleGenerateNewShortUrl,handleGetAnalytics}