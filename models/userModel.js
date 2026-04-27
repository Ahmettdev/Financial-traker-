import mongoose from "mongoose";


const userShema = new mongoose.Schema({
    name:{ type: String , required: true},
    email:{ type: String , required: true},
    password:{ type: String , required: true},
    role:{ type: String ,
            enum: ["user", "admin", "superadmin"],
            default: "user"
        },
    createdAt:{ type: Date, default: Date.now},
    upadatedAt:{ type: Date, default: Date.now}
})
export default mongoose.model("User", userShema)
