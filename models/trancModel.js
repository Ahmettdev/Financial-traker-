import mongoose from "mongoose"


/// transcation Model Data 

export const TranData = new mongoose.Schema({
   title:{type: String , required: true},
   amount: {type: String, required:true },
   type: {type: String , required: true,
    enum: ["expense", "Income"],
    default: ""
    },
    category: {type: String , require: true,  
    },
    createdAt:{ type: Date, default: Date.now},
    upadatedAt:{ type: Date, default: Date.now}
})
const TrancModel = mongoose.model("TrancModel", TranData);

export default TrancModel;
