import { newTable } from "../models/tableModel.js"
export const createTable=async(req,res)=>{
    const{name,products,price,date}=req.body
    try {
        const table=await newTable.create({name,products,price,date})
        res.status(200).json(table)
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}

export const getTable=async(req,res)=>{
    try {
        const table=await newTable.find()
        res.status(200).json(table)
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}

export const getTableId=async(req,res)=>{
    try {
        const params=req.params
        const table=await newTable.findOne({price:params.price})
        res.status(200).json(table)
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}

export const deleteTable=async(req,res)=>{
    try {
        const params=req.params
        const table=await newTable.deleteOne({price:params.price})
        res.status(200).json(table)
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}

export const updateTable=async(req,res)=>{
    const{name,products,price,date}=req.body
    try {
        const params=req.params
        const table=await newTable.findOneAndUpdate({price:params.price},{name,products,price,date},{new:true})
        res.status(200).json(table)
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}
