import Jwt from "jsonwebtoken";

export const GenerateToken = (id) =>{
    return Jwt.sign({id}, process.env.JWT_SECURE, {expiresIn : '1d'})
}









// const jwt = require('jsonwebtoken');

// const GenerateJWT = (id)=>{
//     return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn : '1h'});
// }

// module.exports = GenerateJWT;