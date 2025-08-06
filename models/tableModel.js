import mongoose  from "mongoose";
const schema=new mongoose. Schema({name:String,products:String,price:Number,date:Number})
export const newTable=mongoose.model("newTable",schema)
