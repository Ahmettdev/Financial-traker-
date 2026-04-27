import UserDate from "../models/userModel.js"
import TranData from "../models/trancModel.js"
import { GenerateToken } from "../models/GenerateToken.js";


// export const CreateTransaction = (req, res) =>{
//   const {name , email , password , role} = req.body;

//   if(!name || !email || !password){
//     return res.status(400).json({message: "Please fill all the fields"});
//   }
//     const newUser = new UserDate({
//         name,
//         email,  
//         password,
//         role
//     })  
//     newUser.save()
//     .then((newUser) =>{
//         res.status(201).json({message: "User created successfully", newUser});
//     })
//     .catch((err) =>{
//         res.status(500).json({message: "Server error", error: err.message});
//     })
 
// }

export const CreateTransaction =  async (req, res) =>{
    const {name , email , password , role } = req.body;
   
    try {
         const exiting = await UserDate.findOne({email});
         if(exiting) return res.status(400).json({message: "User already exists"});

       const NewUser = await UserDate.create ({
        name,
        email,
        password,
        role
       })
     const Token = GenerateToken (NewUser._id);
     res.status(201).json({message: "User created successfully", Token});
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }

}
export const GetAllTransactions = (req , res) =>{

    const Getuser = UserDate.find().select("-password -__v").sort({createdAt: -1}).countDocuments();
    Getuser.then((users) =>{
        res.status(200).json({message: "All users", users});
    })
    .catch((err) =>{
        res.status(500).json({message: "Server error", error: err.message});
    })
}

export const GetAllViews = async ( req, res ) =>{
    const Getuser =  await UserDate.find().select("-password -__v").sort({createdAt: -1});
    res.status(200).json({message: "All users", Getuser});
}

export const LogIn = async (req , res) =>{
    const {email , password} = req.body;
    try {
        email.toLowerCase();
        const user = await UserDate.findOne({email});
        
        if(!user || !password) return res.status(400).json({message: "Invalid email or password"});
        const Token = GenerateToken(user._id);
        res.status(200).json({message: "Login successful", Token});
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }

}

export const CreateTrancation = (req , res , next) =>{
    const { title, amount, type ,  category} = req.body;
    if(!title || !amount || !type || !category) {
        return res.status(400).json({message : "You Must fill al of Those ! please carefully ."})
    } 
    if(!["expense", "Income"].includes(type)){
        return res.status(400).json({message: "Type must be either 'expense' or 'Income'"});
    }
    const NewTran = new TranData({
        title,
        amount,
        type,
        category
    })
    NewTran.save()
    .then((newTran) =>{
        res.status(201).json({message: "Transaction created successfully", newTran});
    })
    .catch((err) =>{
        res.status(500).json({message: "Server error", error: err.message});
    })
}  

export const UpdateTrancation = (req , res) =>{
    const {title, amount, type ,  category} = req.body;
    const {id} = req.params;
   try {
       if(!id === TranData._id) return res.status(404).json({message: "Transaction not found"});
       const UpadateTrans = TranData.findByIdAndUpdate(id, {
        title,
        amount,
        type,
        category
       }, {new: true}); 
       if(!title || !amount || !type || !category ) {
        return res.status(400).json({message : "You Must fill al of Those ! please carefully ."})
    }
    if(!["expense", "Income"].includes(type)){
        return res.status(400).json({message: "waa inaa doradaa mid kamid ah 'expense' or 'Income'"});
    }
         UpadateTrans.then((update) =>{ 
            res.status(200).json({message: "Transaction updated successfully", update});
        })
        .catch((err) =>{
            res.status(500).json({message: "Server error", error: err.message});
        })
    
   } catch (error) {
    res.status(500).json({message: "Server error", error: error.message});
   }
}
export const DeleteTrans  = async (req , res) =>{
    const {id} = req.params;
    try {
        const DeleteTrans = TranData.findByIdAndDelete(id);
        DeleteTrans.then((deleteT) =>{
            res.status(200).json({message: "Transaction deleted successfully", deleteT});
        })
        .catch((err) =>{
            res.status(500).json({message: "Server error", error: err.message});
        })
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
        
    }
}

export const GetTrans  = async ( req, res ) =>{
    const AllTrans = await TranData.find().sort({createdAt: -1}).countDocuments();
    if(!AllTrans) return res.status(404).json({message: "No transactions found"});
    res.status(200).json({message: "All transactions", AllTrans});
}
export const AllUsers = async (req, res) =>{
    const Getuser =  await UserDate.find().select("-password").sort({createdAt: -1});
    const CountUser = await UserDate.find().select("*").countDocuments();
    res.status(200).json({message: "All users", CountUser , Getuser});
   
}