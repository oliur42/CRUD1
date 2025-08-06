import mongoose from "mongoose";
export const tableConnect = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL)
        console.log("Database is connected")
    } catch (error) {
        console.log(error)
    }
}