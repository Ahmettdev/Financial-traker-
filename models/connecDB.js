import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config();

const ConnectDB = mongoose.connect(process.env.MONGOOSEDB_URL)
.then(() =>{ console.log("MongoDB is connected successfully")})
.catch((err) =>{ console.log("MongoDB connection failed", err)})


export default ConnectDB;