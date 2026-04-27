import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

export const authen = async ( req , res , next)=>{
 const Token = req.headers.authorization?.split(" ")[1];
 console.log(Token);
 if(!Token) return res.status(401).json({message: "Unauthorized....."});
 try {
    const Decoded = jwt.verify(Token, process.env.JWT_SECURE);
    const user = await userModel.findById(Decoded.id).select("-password -__v");
    if(!user) return res.status(401).json({message: "Unauthorized....."});
    req.user = user;
    next();
    
 } catch (error) {
    res.status(401).json({message: "Unauthorized.....", error: error.message});     
 }
}

export const Author = (...role) =>{
return (req , res, next ) =>{
   console.log(req.user);
    if(!role.includes(req.user.role)) return res.status(403).json({message: "Waakaa mamnuuca"});
    next();
}
}








// export const authMiddleware = (req, res, next) =>{
//     const token = req.headers.authorization;
//     if(!token){
//         return res.status(401).json({message: "Unauthorized"});
//     }
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (error) {
//         return res.status(401).json({message: "Unauthorized"});
//     }   
// }