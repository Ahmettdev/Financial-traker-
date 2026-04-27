import UserData from "../models/userModel.js"



// export const AutheAdmin =  async (...role)=>{
    
//     return async (req , res , next) =>{
//         console.log(role.user.role)
//         try {
//             const userDataAl = await UserData.find().select("-password -__v").sort({createdAt: -1}).countDocuments();
//             console.log(userDataAl)
//             res.status(200).json({message: "All users", userDataAl});
//         } catch (error) {
//             res.status(500).json({message: "Server error", error: error.message});
//         }
// }
// }

export const AutheAdmin = async (req , res) =>{
    const userDataAl = await UserData.find().select("-password -__v").sort({createdAt: -1}).countDocuments();

    res.status(200).json({message: "All users", userDataAl});
}