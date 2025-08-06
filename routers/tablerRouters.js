import express from "express"
import { createTable, deleteTable, getTable, getTableId, updateTable } from "../controller/tableController.js"
export const router=express.Router()
router.post("/table",createTable)
router.get("/table",getTable)
router.get("/table/:price",getTableId)
router.delete("/table/:price",deleteTable)
router.put("/table/:price",updateTable)